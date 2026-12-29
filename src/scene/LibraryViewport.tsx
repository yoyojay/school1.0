import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type {
  CourseBook,
  LibraryWingId,
  LightingMood,
} from '../data/yojoLibrary';
import { LIBRARY_WINGS } from '../data/yojoLibrary';
import {
  buildLibraryArchitecture,
  type InteractiveBookHandle,
  type LibrarySceneArtifacts,
} from './libraryBuilder';

interface LibraryViewportProps {
  books: CourseBook[];
  activeWing: LibraryWingId;
  selectedBookId: string | null;
  focusBookId: string | null;
  focusCounter: number;
  lightingMood: LightingMood;
  completedLessonIds: Set<string>;
  customGlbUrl?: string | null;
  onSelectBook: (bookId: string) => void;
}

interface HoverTooltip {
  book: CourseBook;
  x: number;
  y: number;
}

const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function LibraryViewport({
  books,
  activeWing,
  selectedBookId,
  focusBookId,
  focusCounter,
  lightingMood,
  completedLessonIds,
  customGlbUrl,
  onSelectBook,
}: LibraryViewportProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [hoveredTooltip, setHoveredTooltip] = useState<HoverTooltip | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [glbLoading, setGlbLoading] = useState(false);

  const onSelectBookRef = useRef(onSelectBook);
  onSelectBookRef.current = onSelectBook;

  const selectedBookIdRef = useRef<string | null>(selectedBookId);
  selectedBookIdRef.current = selectedBookId;

  const lightingMoodRef = useRef<LightingMood>(lightingMood);
  lightingMoodRef.current = lightingMood;

  const artifactsRef = useRef<LibrarySceneArtifacts | null>(null);
  const handlesRef = useRef<InteractiveBookHandle[]>([]);
  const cameraGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(...LIBRARY_WINGS[0].cameraPosition),
    target: new THREE.Vector3(...LIBRARY_WINGS[0].cameraTarget),
    active: false,
  });

  // Load user-provided baked Blender/D5/SketchUp .glb architectural model when supplied
  useEffect(() => {
    const artifacts = artifactsRef.current;
    if (!artifacts) return;

    // Clear previous custom model
    while (artifacts.customModelGroup.children.length > 0) {
      artifacts.customModelGroup.remove(artifacts.customModelGroup.children[0]);
    }

    if (!customGlbUrl) {
      artifacts.proceduralGroup.visible = true;
      setGlbLoading(false);
      return;
    }

    let cancelled = false;
    setGlbLoading(true);
    const loader = new GLTFLoader();
    loader.load(
      customGlbUrl,
      (gltf) => {
        if (cancelled) return;
        const model = gltf.scene;
        // Auto-normalize scale & anchor cleanly onto y = 0 floor
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const targetSpan = 22;
        const scale = targetSpan / maxDim;
        model.scale.setScalar(scale);

        const scaledBox = new THREE.Box3().setFromObject(model);
        const center = scaledBox.getCenter(new THREE.Vector3());
        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y -= scaledBox.min.y;

        artifacts.customModelGroup.add(model);
        artifacts.proceduralGroup.visible = false;
        setGlbLoading(false);
      },
      undefined,
      () => {
        if (!cancelled) {
          artifacts.proceduralGroup.visible = true;
          setGlbLoading(false);
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [customGlbUrl]);

  // Trigger camera flight when activeWing changes
  useEffect(() => {
    if (focusBookId) return;
    const wing = LIBRARY_WINGS.find((w) => w.id === activeWing);
    if (!wing) return;
    cameraGoalRef.current.pos.set(...wing.cameraPosition);
    cameraGoalRef.current.target.set(...wing.cameraTarget);
    cameraGoalRef.current.active = true;
  }, [activeWing, focusBookId]);

  // Trigger camera flight directly to a specific book when requested
  useEffect(() => {
    if (!focusBookId) return;
    const handle = handlesRef.current.find((h) => h.book.id === focusBookId);
    if (!handle) return;
    cameraGoalRef.current.pos.copy(handle.focusCameraPos);
    cameraGoalRef.current.target.copy(handle.focusTargetPos);
    cameraGoalRef.current.active = true;
  }, [focusBookId, focusCounter]);

  // Rebuild interactive books when books list or completion progress changes
  useEffect(() => {
    if (!artifactsRef.current) return;
    const visibleBooks = books.filter((b) => b.publishStatus === 'published');
    handlesRef.current = artifactsRef.current.rebuildBooks(
      visibleBooks,
      completedLessonIds,
    );
  }, [books, completedLessonIds]);

  // Mount Three.js scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#100c09');
    scene.fog = new THREE.FogExp2('#100c09', 0.0145);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.2, 95);
    camera.position.set(...LIBRARY_WINGS[0].cameraPosition);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Studio RoomEnvironment reflection map for polished brass, walnut clearcoat & concrete sheen
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Cinematic warm/cool twilight skylight + interior architectural lighting rig
    const hemiLight = new THREE.HemisphereLight(0x8ea9c4, 0x2d1d12, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffddb0, 1.45);
    keyLight.position.set(4, 15, 7);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 38;
    keyLight.shadow.camera.left = -14;
    keyLight.shadow.camera.right = 14;
    keyLight.shadow.camera.top = 14;
    keyLight.shadow.camera.bottom = -14;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7aa4cc, 0.6);
    rimLight.position.set(-8, 12, -12);
    scene.add(rimLight);

    const domeLight = new THREE.PointLight(0xffca78, 4.6, 32, 1.4);
    domeLight.position.set(0, 10.6, -2.2);
    scene.add(domeLight);

    // Build rectangular glass-vaulted architectural 藏经阁
    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const artifacts = buildLibraryArchitecture(maxAnisotropy, isSoftwareGl);
    artifactsRef.current = artifacts;
    scene.add(artifacts.root);

    const initialPublished = books.filter((b) => b.publishStatus === 'published');
    handlesRef.current = artifacts.rebuildBooks(
      initialPublished,
      completedLessonIds,
    );

    // Selective Subtle Warm Bloom Composer (Hardware WebGL only for smooth 60fps!)
    let composer: EffectComposer | null = null;
    if (!isSoftwareGl) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        0.34, // subtle warm cinematic glow on LED cove strips & Edison pendants
        0.58,
        0.86, // high threshold so text & wood stay razor sharp
      );
      composer.addPass(bloomPass);
      composer.addPass(new OutputPass());
      renderer.compile(scene, camera);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...LIBRARY_WINGS[0].cameraTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.minDistance = 2.0;
    controls.maxDistance = 21.0;
    controls.panSpeed = 0.6;
    controls.rotateSpeed = 0.62;
    controls.update();

    const cancelFlight = () => {
      cameraGoalRef.current.active = false;
    };
    controls.addEventListener('start', cancelFlight);

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let hoveredBookId: string | null = null;
    let lastRaycastMs = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const pickBookAt = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(_pointerNdc, camera);
      const hitMeshes = handlesRef.current.map((h) => h.hitMesh);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData.bookId as string | undefined;
        return handlesRef.current.find((h) => h.book.id === id) ?? null;
      }
      return null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastRaycastMs < 40) return;
      lastRaycastMs = now;

      const hit = pickBookAt(e.clientX, e.clientY);
      if (hit) {
        hoveredBookId = hit.book.id;
        renderer.domElement.style.cursor = 'pointer';
        setHoveredTooltip({
          book: hit.book,
          x: e.clientX,
          y: e.clientY,
        });
      } else if (hoveredBookId !== null) {
        hoveredBookId = null;
        renderer.domElement.style.cursor = 'grab';
        setHoveredTooltip(null);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return;

      const hit = pickBookAt(e.clientX, e.clientY);
      if (hit) {
        cameraGoalRef.current.pos.copy(hit.focusCameraPos);
        cameraGoalRef.current.target.copy(hit.focusTargetPos);
        cameraGoalRef.current.active = true;
        onSelectBookRef.current(hit.book.id);
      }
    };

    const onPointerLeave = () => {
      hoveredBookId = null;
      renderer.domElement.style.cursor = 'default';
      setHoveredTooltip(null);
    };

    const canvas = renderer.domElement;
    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer?.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const eveningBg = new THREE.Color('#100c09');
    const morningBg = new THREE.Color('#231c16');
    const activeBg = new THREE.Color('#100c09');

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (cameraGoalRef.current.active) {
        const lambda = 4.6;
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          cameraGoalRef.current.pos.x,
          lambda,
          dt,
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          cameraGoalRef.current.pos.y,
          lambda,
          dt,
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          cameraGoalRef.current.pos.z,
          lambda,
          dt,
        );

        controls.target.x = THREE.MathUtils.damp(
          controls.target.x,
          cameraGoalRef.current.target.x,
          lambda,
          dt,
        );
        controls.target.y = THREE.MathUtils.damp(
          controls.target.y,
          cameraGoalRef.current.target.y,
          lambda,
          dt,
        );
        controls.target.z = THREE.MathUtils.damp(
          controls.target.z,
          cameraGoalRef.current.target.z,
          lambda,
          dt,
        );

        if (
          camera.position.distanceTo(cameraGoalRef.current.pos) < 0.04 &&
          controls.target.distanceTo(cameraGoalRef.current.target) < 0.04
        ) {
          cameraGoalRef.current.active = false;
        }
      }

      controls.update();

      const currentSelected = selectedBookIdRef.current;
      for (let i = 0; i < handlesRef.current.length; i++) {
        const h = handlesRef.current[i];
        const isSelected = h.book.id === currentSelected;
        const isHovered = h.book.id === hoveredBookId;
        const targetPull = isSelected ? 0.34 : isHovered ? 0.2 : 0;

        h.pullAmount = THREE.MathUtils.damp(h.pullAmount, targetPull, 8.5, dt);
        _vec3A.copy(h.homePos).addScaledVector(h.pullDir, h.pullAmount);
        h.group.position.copy(_vec3A);

        const targetEmissive = isSelected ? 0.36 : isHovered ? 0.24 : 0.06;
        h.spineMaterial.emissiveIntensity = THREE.MathUtils.damp(
          h.spineMaterial.emissiveIntensity,
          targetEmissive,
          8,
          dt,
        );
      }

      const isMorning = lightingMoodRef.current === 'morning-sun';
      activeBg.lerp(isMorning ? morningBg : eveningBg, 1 - Math.exp(-3 * dt));
      scene.background = activeBg;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(activeBg);
        scene.fog.density = THREE.MathUtils.damp(
          scene.fog.density,
          isMorning ? 0.009 : 0.0145,
          3,
          dt,
        );
      }
      keyLight.intensity = THREE.MathUtils.damp(
        keyLight.intensity,
        isMorning ? 2.15 : 1.45,
        3,
        dt,
      );
      hemiLight.intensity = THREE.MathUtils.damp(
        hemiLight.intensity,
        isMorning ? 1.15 : 0.72,
        3,
        dt,
      );
      domeLight.intensity = THREE.MathUtils.damp(
        domeLight.intensity,
        isMorning ? 3.4 : 4.8,
        3,
        dt,
      );
      for (let i = 0; i < artifacts.lampLights.length; i++) {
        artifacts.lampLights[i].intensity = THREE.MathUtils.damp(
          artifacts.lampLights[i].intensity,
          isMorning ? 1.5 : 2.8,
          3,
          dt,
        );
      }

      artifacts.astrolabeOuter.rotation.y += dt * 0.14;
      artifacts.astrolabeInner.rotation.y -= dt * 0.24;
      for (let i = 0; i < artifacts.lanternGroups.length; i++) {
        artifacts.lanternGroups[i].rotation.z =
          Math.sin(now * 0.0008 + i * 1.4) * 0.018;
      }
      _vec3B.set(0, Math.sin(now * 0.0006) * 0.15, 0);
      artifacts.dustMotes.position.y = _vec3B.y;

      if (composer) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', cancelFlight);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      composer?.dispose();

      artifacts.disposables.geometries.forEach((g) => g.dispose());
      artifacts.disposables.materials.forEach((m) => m.dispose());
      artifacts.disposables.textures.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();

      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
      artifactsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#100c09]">
      <div ref={mountRef} className="h-full w-full" />

      {glbLoading && (
        <div className="pointer-events-none fixed top-20 left-1/2 z-30 -translate-x-1/2 rounded-lg border border-[#d8a962]/35 bg-[#15110e]/95 px-4 py-2 text-xs text-[#f6eee2] shadow-xl">
          正在载入自定义建筑精模 (.glb)...
        </div>
      )}

      {contextLost && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#14100d] px-6 text-center">
          <p className="font-serif text-xl text-[#f4ede2]">
            3D 藏经阁视图暂时休眠
          </p>
          <p className="mt-2 text-sm text-[#b4a899]">
            WebGL 图形上下文已暂停，你仍可通过顶部「架构蓝图」与「运营后台」查看和编辑完整体系。
          </p>
        </div>
      )}

      {hoveredTooltip && (
        <div
          className="pointer-events-none fixed z-30 w-64 rounded-lg border border-[#d8a962]/35 bg-[#16110e]/96 px-3.5 py-2.5 shadow-xl"
          style={{
            left: Math.min(hoveredTooltip.x + 16, window.innerWidth - 276),
            top: Math.max(72, hoveredTooltip.y - 44),
          }}
        >
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#d8a962]">
            <span>{hoveredTooltip.book.callNumber}</span>
            <span>{hoveredTooltip.book.priceLabel}</span>
          </div>
          <div className="mt-1 font-serif text-sm font-semibold text-[#f6efe3]">
            {hoveredTooltip.book.title}
          </div>
          <div className="mt-0.5 text-xs text-[#b4a899]">
            {hoveredTooltip.book.tierName} · 共 {hoveredTooltip.book.lessons.length} 节 · 点击翻阅
          </div>
        </div>
      )}
    </div>
  );
}
