import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import type { CourseBook } from '../data/yojoLibrary';
import {
  createBakedBookshelfTexture,
  createBookCoverTexture,
  createBookSpineTexture,
  createBotanicalFoliageTexture,
  createGlassVaultTexture,
  createGrandPavilionPlaqueTexture,
  createHonedStoneFloorTexture,
  createPlasterTexture,
  createRadialShadowTexture,
  createWingSignTexture,
  createWoodTexture,
} from './textures';

export interface InteractiveBookHandle {
  book: CourseBook;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  spineMaterial: THREE.MeshStandardMaterial;
  ribbonMesh: THREE.Mesh;
  homePos: THREE.Vector3;
  pullDir: THREE.Vector3;
  pullAmount: number;
  focusCameraPos: THREE.Vector3;
  focusTargetPos: THREE.Vector3;
  worldCenter: THREE.Vector3;
}

export interface LibrarySceneArtifacts {
  root: THREE.Group;
  proceduralGroup: THREE.Group;
  customModelGroup: THREE.Group;
  booksGroup: THREE.Group;
  astrolabeOuter: THREE.Group;
  astrolabeInner: THREE.Group;
  lanternGroups: THREE.Group[];
  dustMotes: THREE.Points;
  interactiveBooks: InteractiveBookHandle[];
  lampLights: THREE.PointLight[];
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
  rebuildBooks: (
    books: CourseBook[],
    completedLessonIds: Set<string>,
  ) => InteractiveBookHandle[];
}

interface ShelfAnchor {
  position: THREE.Vector3;
  rotationY: number;
  shelfWidth: number;
  shelfHeights: number[];
  forwardLocal: THREE.Vector3;
}

function createWallSignageTexture(
  badgeNum: string,
  title: string,
  subtitle: string,
  accentHex: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 768, 384);
  grad.addColorStop(0, '#1e1612');
  grad.addColorStop(1, '#120d0a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 384);

  // Subtle vertical dark walnut paneling
  ctx.fillStyle = 'rgba(255,220,180,0.024)';
  for (let x = 0; x < 768; x += 28) {
    ctx.fillRect(x, 0, 2, 384);
  }

  ctx.strokeStyle = 'rgba(216, 169, 98, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, 744, 360);

  // Top-left vermilion badge + Part tag
  if (badgeNum) {
    ctx.fillStyle = accentHex;
    ctx.fillRect(54, 58, 76, 52);
    ctx.fillStyle = '#fff5e8';
    ctx.font = '700 32px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeNum, 92, 85);

    ctx.fillStyle = '#e8c484';
    ctx.font = '600 36px "Fraunces", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(title.split('·')[0].trim(), 150, 86);
  }

  // Main Chinese architectural headline
  const mainTitle = title.includes('·') ? title.split('·')[1].trim() : title;
  ctx.fillStyle = '#f8f0e2';
  ctx.font = '700 72px "Noto Serif SC", Georgia, serif';
  ctx.textAlign = badgeNum ? 'left' : 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(mainTitle, badgeNum ? 54 : 384, badgeNum ? 202 : 168);

  // Colored underline rule
  ctx.fillStyle = accentHex;
  if (badgeNum) {
    ctx.fillRect(54, 268, 220, 4);
  } else {
    ctx.fillRect(264, 240, 240, 4);
  }

  // English / secondary architectural caption
  ctx.fillStyle = '#c9baa6';
  ctx.font = '500 24px "JetBrains Mono", "Noto Sans SC", sans-serif';
  ctx.fillText(subtitle, badgeNum ? 54 : 384, badgeNum ? 314 : 296);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createMonument999Texture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#221a14');
  grad.addColorStop(1, '#120d0a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Classic double brass frame matching Screenshot 1
  ctx.strokeStyle = '#d8a962';
  ctx.lineWidth = 8;
  ctx.strokeRect(18, 18, 476, 476);
  ctx.strokeStyle = 'rgba(216, 169, 98, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, 448, 448);

  ctx.fillStyle = '#f8e6c2';
  ctx.font = '700 132px "Fraunces", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('999', 256, 178);

  ctx.fillStyle = '#d8a962';
  ctx.fillRect(110, 268, 292, 3);

  ctx.fillStyle = '#f8f0e2';
  ctx.font = '700 84px "Noto Serif SC", Georgia, serif';
  ctx.fillText('四章', 256, 354);

  ctx.fillStyle = '#c8b498';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText('FOUR CHAPTERS · CORE', 256, 434);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createVerticalBannerTexture(
  iconChar: string,
  title: string,
  bgHex: string,
  accentHex: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 768);
  grad.addColorStop(0, bgHex);
  grad.addColorStop(1, '#140c0a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 768);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 220, 680);

  // Architectural emblem medallion
  ctx.beginPath();
  ctx.arc(128, 180, 48, 0, Math.PI * 2);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#f8efe0';
  ctx.font = '700 44px "Noto Serif SC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(iconChar, 128, 182);

  // Vertical title below
  const chars = [...title];
  ctx.font = '600 44px "Noto Serif SC", serif';
  chars.forEach((ch, idx) => {
    ctx.fillText(ch, 128, 320 + idx * 74);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createTabletScreenTexture(
  label: string,
  sub: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0, '#2a1d14');
  grad.addColorStop(0.55, '#19120d');
  grad.addColorStop(1, '#332114');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 320);

  ctx.strokeStyle = 'rgba(218, 170, 92, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, 468, 276);

  ctx.beginPath();
  ctx.arc(256, 122, 36, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(184, 59, 40, 0.9)';
  ctx.fill();
  ctx.strokeStyle = '#f5d493';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(246, 108);
  ctx.lineTo(274, 122);
  ctx.lineTo(246, 136);
  ctx.closePath();
  ctx.fillStyle = '#fff5e4';
  ctx.fill();

  ctx.fillStyle = '#f7efe2';
  ctx.font = '600 28px "Noto Serif SC", serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 256, 250);

  ctx.fillStyle = '#d8a962';
  ctx.font = '500 18px "Noto Sans SC", sans-serif';
  ctx.fillText(sub, 256, 282);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function buildLibraryArchitecture(
  maxAnisotropy: number,
  isSoftwareGl: boolean,
): LibrarySceneArtifacts {
  const root = new THREE.Group();
  const proceduralGroup = new THREE.Group();
  const customModelGroup = new THREE.Group();
  const booksGroup = new THREE.Group();

  root.add(proceduralGroup);
  root.add(customModelGroup);
  root.add(booksGroup);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const lampLights: THREE.PointLight[] = [];
  const lanternGroups: THREE.Group[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  // =========================================================================
  // 1. CALIBRATED ARCHITECTURAL PBR MATERIALS & AO-BAKED TEXTURES
  // =========================================================================
  const darkWalnutTex = trackTex(createWoodTexture('#372114', '#160b06', maxAnisotropy));
  const warmOakTex = trackTex(createWoodTexture('#5c3a22', '#2f1c0f', maxAnisotropy));
  const concreteTex = trackTex(createPlasterTexture(maxAnisotropy));
  const honedFloorTex = trackTex(createHonedStoneFloorTexture(maxAnisotropy));
  const glassVaultTex = trackTex(createGlassVaultTexture(maxAnisotropy));
  const foliageTex = trackTex(createBotanicalFoliageTexture(maxAnisotropy));
  const shadowTex = trackTex(createRadialShadowTexture());

  // 3 Distinct 1024x1024 AO-Baked Photorealistic Bookshelf Bay Textures + Bump Maps!
  const shelfTexA = createBakedBookshelfTexture(11, maxAnisotropy);
  const shelfTexB = createBakedBookshelfTexture(27, maxAnisotropy);
  const shelfTexC = createBakedBookshelfTexture(43, maxAnisotropy);
  trackTex(shelfTexA.map);
  trackTex(shelfTexA.bumpMap);
  trackTex(shelfTexB.map);
  trackTex(shelfTexB.bumpMap);
  trackTex(shelfTexC.map);
  trackTex(shelfTexC.bumpMap);

  const shelfPanelMats = [shelfTexA, shelfTexB, shelfTexC].map((st) =>
    trackMat(
      new THREE.MeshStandardMaterial({
        map: st.map,
        bumpMap: st.bumpMap,
        bumpScale: 0.08,
        emissiveMap: st.map,
        emissive: new THREE.Color('#ffbe6b'),
        emissiveIntensity: 0.28,
        roughness: 0.62,
        metalness: 0.08,
      }),
    ),
  );

  const walnutMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: darkWalnutTex,
      roughness: 0.48,
      metalness: 0.08,
    }),
  );
  const oakMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: warmOakTex,
      roughness: 0.46,
      metalness: 0.06,
    }),
  );
  const architecturalConcreteMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: concreteTex,
      color: 0x6e655c,
      roughness: 0.68,
      metalness: 0.04,
    }),
  );
  const blackenedSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e1a18,
      metalness: 0.84,
      roughness: 0.34,
    }),
  );
  const brassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xdca95a,
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.35,
    }),
  );
  // Calibrated emissive LED material (>1.0 luminance triggers silky UnrealBloomPass!)
  const warmLedMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff0cc,
      emissive: 0xffbc62,
      emissiveIntensity: 2.3,
      roughness: 0.2,
    }),
  );
  const bulbGlowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff3d4,
      emissive: 0xffb34d,
      emissiveIntensity: 3.1,
      roughness: 0.15,
    }),
  );
  const botanicalMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: foliageTex,
      alphaTest: 0.42,
      side: THREE.DoubleSide,
      roughness: 0.78,
      metalness: 0.02,
    }),
  );
  const contactShadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    }),
  );

  // =========================================================================
  // 2. HONED ARCHITECTURAL CONCRETE FLOOR WITH LIVE MIRROR REFLECTION
  // =========================================================================
  const floorW = 24;
  const floorD = 28;
  const floorGeo = trackGeo(new THREE.PlaneGeometry(floorW, floorD));

  if (!isSoftwareGl) {
    // Real-time planar mirror reflector beneath translucent honed concrete glaze!
    const reflector = new Reflector(floorGeo, {
      clipBias: 0.003,
      textureWidth: 512,
      textureHeight: 512,
      color: 0x6a5c4e,
    });
    reflector.rotation.x = -Math.PI / 2;
    reflector.position.set(0, 0, -1.5);
    proceduralGroup.add(reflector);

    const floorGlazeMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: honedFloorTex,
        transparent: true,
        opacity: 0.76,
        roughness: 0.26,
        metalness: 0.16,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    );
    const floorGlaze = new THREE.Mesh(floorGeo, floorGlazeMat);
    floorGlaze.rotation.x = -Math.PI / 2;
    floorGlaze.position.set(0, 0.012, -1.5);
    floorGlaze.receiveShadow = true;
    proceduralGroup.add(floorGlaze);
  } else {
    const floorMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: honedFloorTex,
        roughness: 0.3,
        metalness: 0.14,
      }),
    );
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(0, 0, -1.5);
    floorMesh.receiveShadow = true;
    proceduralGroup.add(floorMesh);
  }

  // Subtle inlaid brass architectural floor runner lines leading from entrance to grand staircase
  [-2.6, 2.6].forEach((rx) => {
    const runner = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.045, 16)),
      brassMat,
    );
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(rx, 0.018, 1.5);
    proceduralGroup.add(runner);
  });

  // =========================================================================
  // 3. CURVED STEEL-AND-GLASS BARREL VAULT SKYLIGHT ROOF (Matches Screenshot 1!)
  // =========================================================================
  // Semi-cylindrical vaulted glass ceiling spanning x = -10.2 to +10.2, y = 11.4 to 16.0
  const vaultRadius = 10.4;
  const vaultLength = 25.5;
  const vaultGeo = trackGeo(
    new THREE.CylinderGeometry(
      vaultRadius,
      vaultRadius,
      vaultLength,
      36,
      1,
      true,
      -Math.PI / 2,
      Math.PI,
    ),
  );
  vaultGeo.rotateZ(Math.PI / 2);
  vaultGeo.rotateY(Math.PI / 2);
  const vaultMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: glassVaultTex,
      emissiveMap: glassVaultTex,
      emissive: new THREE.Color('#6b849c'),
      emissiveIntensity: 0.36,
      roughness: 0.25,
      metalness: 0.35,
      side: THREE.BackSide,
    }),
  );
  const vaultMesh = new THREE.Mesh(vaultGeo, vaultMat);
  vaultMesh.position.set(0, 11.0, -1.8);
  vaultMesh.scale.set(1, 0.48, 1); // graceful elliptical architectural barrel arch!
  proceduralGroup.add(vaultMesh);

  // 8 Curved Blackened-Steel Structural Roof Arch Trusses + Longitudinal Purlins
  const archGeo = trackGeo(new THREE.TorusGeometry(vaultRadius - 0.14, 0.13, 8, 40, Math.PI));
  for (let i = 0; i < 8; i++) {
    const zPos = 9.2 - i * 3.15;
    const arch = new THREE.Mesh(archGeo, blackenedSteelMat);
    arch.position.set(0, 11.0, zPos);
    arch.scale.set(1, 0.48, 1);
    proceduralGroup.add(arch);
  }

  // Continuous glowing golden LED cove strips running full length along both nave roof eaves!
  const naveLedGeo = trackGeo(new THREE.BoxGeometry(0.06, 0.06, 24.5));
  [-9.35, 9.35].forEach((lx) => {
    const topLed = new THREE.Mesh(naveLedGeo, warmLedMat);
    topLed.position.set(lx, 10.95, -1.8);
    proceduralGroup.add(topLed);

    const midLed = new THREE.Mesh(naveLedGeo, warmLedMat);
    midLed.position.set(lx, 4.92, -1.8);
    proceduralGroup.add(midLed);
  });

  // =========================================================================
  // 4. TOWERING 3-STORY LEFT & RIGHT ILLUMINATED BOOKSHELF WALLS (AO-Baked!)
  // =========================================================================
  const buildIlluminatedBookWall = (side: -1 | 1) => {
    const wallX = side * 9.8;
    const faceDir = -side; // points inward toward center nave
    const rotY = side === -1 ? Math.PI / 2 : -Math.PI / 2;

    // 5 continuous deep bays along Z from +7.2 to -10.8 (total 18m continuous library wall!)
    const bayWidth = 3.6;
    const bayZs = [5.4, 1.8, -1.8, -5.4, -9.0];

    bayZs.forEach((bz, idx) => {
      // Tier 1 (Ground floor: y = 0 → 4.85)
      const panelT1 = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(bayWidth - 0.16, 4.55)),
        shelfPanelMats[(idx + (side > 0 ? 1 : 0)) % shelfPanelMats.length],
      );
      panelT1.position.set(wallX + faceDir * 0.08, 2.38, bz);
      panelT1.rotation.y = rotY;
      proceduralGroup.add(panelT1);

      // Tier 2 (Mezzanine floor: y = 5.1 → 10.75)
      const panelT2 = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(bayWidth - 0.16, 5.4)),
        shelfPanelMats[(idx + 2) % shelfPanelMats.length],
      );
      panelT2.position.set(wallX + faceDir * 0.08, 7.9, bz);
      panelT2.rotation.y = rotY;
      proceduralGroup.add(panelT2);

      // Real 3D protruding horizontal timber shelf ledges + warm LED strips
      [1.15, 2.35, 3.55, 4.7, 6.45, 7.85, 9.25, 10.65].forEach((ly) => {
        const ledge = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.42, 0.08, bayWidth)),
          walnutMat,
        );
        ledge.position.set(wallX + faceDir * 0.24, ly, bz);
        proceduralGroup.add(ledge);
      });

      // Heavy full-height architectural walnut-and-steel pilaster columns framing every bay!
      const pilaster = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.68, 11.1, 0.34)),
        walnutMat,
      );
      pilaster.position.set(wallX + faceDir * 0.34, 5.55, bz - bayWidth / 2);
      pilaster.castShadow = !isSoftwareGl;
      proceduralGroup.add(pilaster);

      // Vertical glowing architectural brass strip inlaid on pilaster face
      const pTrim = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.03, 10.8, 0.04)),
        brassMat,
      );
      pTrim.position.set(wallX + faceDir * 0.69, 5.55, bz - bayWidth / 2);
      proceduralGroup.add(pTrim);
    });

    // End cap pilaster at south edge
    const endPil = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.68, 11.1, 0.34)),
      walnutMat,
    );
    endPil.position.set(wallX + faceDir * 0.34, 5.55, 7.2);
    proceduralGroup.add(endPil);

    // Cantilevered 2nd-Floor Mezzanine Walkway Deck along Left & Right Walls (y = 5.05)
    const walkDeck = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.85, 0.28, 19.5)),
      walnutMat,
    );
    walkDeck.position.set(wallX + faceDir * 0.9, 5.02, -1.8);
    proceduralGroup.add(walkDeck);

    // Brass top handrail + slim blackened steel vertical balustrade spindles along mezzanine
    const railX = wallX + faceDir * 1.76;
    const hRail = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.06, 0.05, 19.4)),
      brassMat,
    );
    hRail.position.set(railX, 6.08, -1.8);
    proceduralGroup.add(hRail);

    const bSpindleGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.95, 6));
    const spCount = 38;
    const spInst = new THREE.InstancedMesh(bSpindleGeo, blackenedSteelMat, spCount);
    const dObj = new THREE.Object3D();
    for (let i = 0; i < spCount; i++) {
      dObj.position.set(railX, 5.6, 7.6 - i * 0.51);
      dObj.rotation.set(0, 0, 0);
      dObj.scale.set(1, 1, 1);
      dObj.updateMatrix();
      spInst.setMatrixAt(i, dObj.matrix);
    }
    spInst.instanceMatrix.needsUpdate = true;
    proceduralGroup.add(spInst);

    // Warm Edison glass pendant lamps hanging beneath the mezzanine walkway!
    for (let i = 0; i < 4; i++) {
      const pz = 4.6 - i * 3.8;
      const pCord = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.009, 0.009, 0.9, 6)),
        blackenedSteelMat,
      );
      pCord.position.set(railX - faceDir * 0.3, 4.45, pz);
      proceduralGroup.add(pCord);

      const pBulb = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.09, 10, 10)),
        bulbGlowMat,
      );
      pBulb.position.set(railX - faceDir * 0.3, 3.98, pz);
      proceduralGroup.add(pBulb);
    }

    // Upper clerestory Edison pendants at y = 9.9
    for (let i = 0; i < 4; i++) {
      const pz = 4.6 - i * 3.8;
      const pCord = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.009, 0.009, 1.3, 6)),
        blackenedSteelMat,
      );
      pCord.position.set(railX - faceDir * 0.25, 10.35, pz);
      proceduralGroup.add(pCord);

      const pBulb = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.11, 10, 10)),
        bulbGlowMat,
      );
      pBulb.position.set(railX - faceDir * 0.25, 9.65, pz);
      proceduralGroup.add(pBulb);
    }
  };

  buildIlluminatedBookWall(-1); // Left towering wall
  buildIlluminatedBookWall(1); // Right towering wall

  // Monumental Integrated Architectural Wall Signage (Matches Screenshot 1 & 2!)
  const leftSignTex = trackTex(
    createWallSignageTexture(
      '01',
      'Part 1 · AI概念基础',
      'AI CONCEPTS FOUNDATION',
      '#b83b28',
      maxAnisotropy,
    ),
  );
  const leftSignMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(4.2, 2.1)),
    trackMat(
      new THREE.MeshStandardMaterial({
        map: leftSignTex,
        roughness: 0.35,
        metalness: 0.16,
        emissive: 0x261a10,
        emissiveIntensity: 0.35,
      }),
    ),
  );
  leftSignMesh.position.set(-9.05, 7.65, 1.8);
  leftSignMesh.rotation.y = Math.PI / 2;
  proceduralGroup.add(leftSignMesh);

  const rightSignTex = trackTex(
    createWallSignageTexture(
      '02',
      'Part 2 · 中年职场人AI',
      'AI FOR PROFESSIONALS',
      '#b83b28',
      maxAnisotropy,
    ),
  );
  const rightSignMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(4.2, 2.1)),
    trackMat(
      new THREE.MeshStandardMaterial({
        map: rightSignTex,
        roughness: 0.35,
        metalness: 0.16,
        emissive: 0x261a10,
        emissiveIntensity: 0.35,
      }),
    ),
  );
  rightSignMesh.position.set(9.05, 7.65, 1.8);
  rightSignMesh.rotation.y = -Math.PI / 2;
  proceduralGroup.add(rightSignMesh);

  // Prussian-Blue & Cinnabar-Red Hanging Vertical Silk Banners (Matches Screenshot 1!)
  const blueBannerTex = trackTex(
    createVerticalBannerTexture('AI', '概念基础', '#253d4f', '#d8a962', maxAnisotropy),
  );
  const redBannerTex = trackTex(
    createVerticalBannerTexture('阅', '经验蒸馏', '#75231b', '#e5ba70', maxAnisotropy),
  );
  [
    { x: -8.25, z: -2.6, rotY: Math.PI / 2, tex: blueBannerTex },
    { x: 8.25, z: -2.6, rotY: -Math.PI / 2, tex: redBannerTex },
  ].forEach((b) => {
    const bg = new THREE.Group();
    bg.position.set(b.x, 5.9, b.z);
    bg.rotation.y = b.rotY;

    const bar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 1.35, 8)),
      brassMat,
    );
    bar.rotation.z = Math.PI / 2;
    bar.position.y = 1.72;
    bg.add(bar);

    const cloth = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.18, 3.4)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: b.tex,
          roughness: 0.72,
          side: THREE.DoubleSide,
        }),
      ),
    );
    bg.add(cloth);
    proceduralGroup.add(bg);
    lanternGroups.push(bg);
  });

  // =========================================================================
  // 5. NORTH FOCAL APSE: 2-STORY MEZZANINE, "PART 3 设计师" & "免费三节" CROWN
  // =========================================================================
  const northZ = -12.6;

  // Back solid architectural wall
  const backWall = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(20.6, 12.2, 0.4)),
    walnutMat,
  );
  backWall.position.set(0, 6.1, northZ - 0.3);
  proceduralGroup.add(backWall);

  // Full-width North Mezzanine Balcony Deck (y = 5.05)
  const northMezz = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(19.6, 0.32, 3.8)),
    walnutMat,
  );
  northMezz.position.set(0, 5.02, northZ + 1.9);
  proceduralGroup.add(northMezz);

  // Continuous golden LED strip along North Mezzanine balcony edge
  const northLed = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(18.6, 0.055, 0.06)),
    warmLedMat,
  );
  northLed.position.set(0, 4.86, northZ + 3.82);
  proceduralGroup.add(northLed);

  // North Mezzanine Brass Handrail & Spindles
  const nRail = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(16.6, 0.05, 0.06)),
    brassMat,
  );
  nRail.position.set(0, 6.08, northZ + 3.74);
  proceduralGroup.add(nRail);

  // Baked-AO Illuminated Bookcases flanking the North Wall (Ground & Mezzanine)
  [-6.2, -2.9, 2.9, 6.2].forEach((nx, idx) => {
    const t1 = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.1, 4.6)),
      shelfPanelMats[idx % shelfPanelMats.length],
    );
    t1.position.set(nx, 2.38, northZ + 0.05);
    proceduralGroup.add(t1);
  });
  [-6.4, -3.5, 3.5, 6.4].forEach((nx, idx) => {
    const t2 = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.75, 4.6)),
      shelfPanelMats[(idx + 1) % shelfPanelMats.length],
    );
    t2.position.set(nx, 7.55, northZ + 0.05);
    proceduralGroup.add(t2);
  });

  // Central Upper Dark-Walnut Feature Panel: "Part 3 · 设计师" (Matches Screenshot 1!)
  const part3Tex = trackTex(
    createWallSignageTexture(
      '',
      'Part 3 · 设计师',
      'FOR DESIGNERS · A01 / 双蒸馏阁',
      '#d8a962',
      maxAnisotropy,
    ),
  );
  const part3Panel = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.8, 3.9, 0.35)),
    walnutMat,
  );
  part3Panel.position.set(0, 7.45, northZ + 0.28);
  proceduralGroup.add(part3Panel);

  const part3Face = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(3.45, 2.35)),
    trackMat(
      new THREE.MeshStandardMaterial({
        map: part3Tex,
        roughness: 0.35,
        metalness: 0.14,
        emissive: 0x261a10,
        emissiveIntensity: 0.36,
      }),
    ),
  );
  part3Face.position.set(0, 7.55, northZ + 0.48);
  proceduralGroup.add(part3Face);

  // Monumental High Crown Frieze: "免费三节 · FREE 3 LESSONS" (Matches Screenshot 2!)
  const crownTex = trackTex(
    createGrandPavilionPlaqueTexture(
      '免费三节',
      'FREE 3 LESSONS  ·  YOJO 藏经阁',
      maxAnisotropy,
    ),
  );
  const crownBack = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(7.6, 2.2, 0.3)),
    walnutMat,
  );
  crownBack.position.set(0, 10.65, northZ + 1.35);
  proceduralGroup.add(crownBack);

  const crownFace = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(7.4, 2.08)),
    trackMat(
      new THREE.MeshStandardMaterial({
        map: crownTex,
        roughness: 0.3,
        metalness: 0.18,
        emissive: 0x332010,
        emissiveIntensity: 0.46,
      }),
    ),
  );
  crownFace.position.set(0, 10.65, northZ + 1.52);
  proceduralGroup.add(crownFace);

  // Warm glowing architectural LED portal arch framing the upper crown
  const crownLedTop = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(11.6, 0.06, 0.06)),
    warmLedMat,
  );
  crownLedTop.position.set(0, 11.82, northZ + 1.52);
  proceduralGroup.add(crownLedTop);
  const crownLedBot = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(10.4, 0.05, 0.05)),
    warmLedMat,
  );
  crownLedBot.position.set(0, 9.48, northZ + 1.52);
  proceduralGroup.add(crownLedBot);

  // =========================================================================
  // 6. GRAND CENTRAL SYMMETRICAL DOUBLE-SPLIT ARCHITECTURAL STAIRCASE!
  // =========================================================================
  const stairGroup = new THREE.Group();
  proceduralGroup.add(stairGroup);

  // Lower central architectural concrete flight (11 backlit steps: z = -3.6 → -7.1, y = 0 → 2.55)
  const lowerSteps = 11;
  for (let s = 0; s < lowerSteps; s++) {
    const sy = (s + 0.5) * (2.55 / lowerSteps);
    const sz = -3.5 - s * 0.33;
    const stepW = 2.9 + (lowerSteps - s) * 0.08;
    const stepMesh = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(stepW, 0.22, 0.36)),
      architecturalConcreteMat,
    );
    stepMesh.position.set(0, sy, sz);
    stepMesh.receiveShadow = true;
    stairGroup.add(stepMesh);

    const stepLed = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(stepW - 0.14, 0.028, 0.03)),
      warmLedMat,
    );
    stepLed.position.set(0, sy + 0.065, sz + 0.19);
    stairGroup.add(stepLed);
  }

  // Mid-Landing Architectural Concrete Slab (y = 2.55, z = -7.6)
  const midLanding = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.9, 0.36, 2.0)),
    architecturalConcreteMat,
  );
  midLanding.position.set(0, 2.42, -7.6);
  midLanding.receiveShadow = true;
  stairGroup.add(midLanding);

  // Iconic "999 四章" Dark-Bronze & Gold Architectural Monument mounted prominently at center landing!
  const mon999Tex = trackTex(createMonument999Texture(maxAnisotropy));
  const mon999Box = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.35, 2.35, 0.22)),
    blackenedSteelMat,
  );
  mon999Box.position.set(0, 4.15, -7.95);
  stairGroup.add(mon999Box);

  const mon999Face = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(2.22, 2.22)),
    trackMat(
      new THREE.MeshStandardMaterial({
        map: mon999Tex,
        roughness: 0.32,
        metalness: 0.24,
        emissive: 0x301e0e,
        emissiveIntensity: 0.48,
      }),
    ),
  );
  mon999Face.position.set(0, 4.15, -7.83);
  stairGroup.add(mon999Face);

  // Symmetrical Cantilevered Left & Right Split Concrete Flights climbing to Mezzanine (y = 2.55 → 5.05)
  [-1, 1].forEach((side) => {
    // Diagonal architectural concrete stringer beam
    const beam = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.6, 0.42, 1.55)),
      architecturalConcreteMat,
    );
    beam.position.set(side * 3.85, 3.65, -7.85);
    beam.rotation.z = side * 0.47;
    stairGroup.add(beam);

    // Individual upper backlit treads
    for (let s = 0; s < 10; s++) {
      const sy = 2.6 + (s + 0.5) * (2.45 / 10);
      const sx = side * (1.75 + s * 0.44);
      const uStep = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.46, 0.14, 1.52)),
        architecturalConcreteMat,
      );
      uStep.position.set(sx, sy, -7.85);
      stairGroup.add(uStep);

      const uLed = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.03, 0.024, 1.4)),
        warmLedMat,
      );
      uLed.position.set(sx - side * 0.23, sy + 0.05, -7.85);
      stairGroup.add(uLed);
    }

    // Sleek brass diagonal handrail & blackened-steel vertical balustrade bars
    const uRail = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.4, 0.055, 0.055)),
      brassMat,
    );
    uRail.position.set(side * 3.85, 4.78, -7.12);
    uRail.rotation.z = side * 0.47;
    stairGroup.add(uRail);

    for (let b = 0; b < 9; b++) {
      const bx = side * (1.85 + b * 0.5);
      const by = 3.25 + b * 0.24;
      const bar = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.95, 6)),
        blackenedSteelMat,
      );
      bar.position.set(bx, by, -7.12);
      stairGroup.add(bar);
    }
  });

  // =========================================================================
  // 7. ILLUMINATED INTERACTIVE COURSE DISPLAY NICHES (For All 5 Wings!)
  // =========================================================================
  const shelfAnchors = new Map<string, ShelfAnchor>();

  function createShowcaseAlcove(opts: {
    key: string;
    position: [number, number, number];
    rotationY: number;
    width: number;
    title: string;
    subtitle: string;
    accentHex: string;
  }) {
    const g = new THREE.Group();
    g.position.set(...opts.position);
    g.rotation.y = opts.rotationY;

    const w = opts.width;
    const h = 3.65;
    const d = 0.72;

    // Dark walnut display vitrine frame
    const base = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(w + 0.14, 0.36, d + 0.12)),
      walnutMat,
    );
    base.position.y = 0.18;
    g.add(base);

    const back = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(w - 0.1, h - 0.4, 0.08)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x160f0b,
          roughness: 0.75,
        }),
      ),
    );
    back.position.set(0, h / 2, -d / 2 + 0.05);
    g.add(back);

    [-w / 2 + 0.08, w / 2 - 0.08].forEach((px) => {
      const pil = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.16, h, d)),
        walnutMat,
      );
      pil.position.set(px, h / 2, 0);
      g.add(pil);
    });

    const crown = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(w + 0.18, 0.18, d + 0.14)),
      walnutMat,
    );
    crown.position.y = h + 0.05;
    g.add(crown);

    // 2 illuminated showcase shelves
    const shelfHeights = [0.68, 2.02];
    shelfHeights.forEach((sy) => {
      const board = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(w - 0.2, 0.06, d - 0.06)),
        oakMat,
      );
      board.position.set(0, sy - 0.03, 0.02);
      g.add(board);

      const led = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(w - 0.28, 0.024, 0.035)),
        warmLedMat,
      );
      led.position.set(0, sy + 1.24, d / 2 - 0.1);
      g.add(led);
    });

    // Crisp illuminated nameplate on crown
    const sTex = trackTex(
      createWingSignTexture(opts.title, opts.subtitle, opts.accentHex, maxAnisotropy),
    );
    const sMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(Math.min(w - 0.08, 2.35), 0.56)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: sTex,
          roughness: 0.34,
          metalness: 0.2,
          emissive: 0x2b1c10,
          emissiveIntensity: 0.4,
        }),
      ),
    );
    sMesh.position.set(0, h + 0.44, d / 2 + 0.02);
    g.add(sMesh);

    proceduralGroup.add(g);

    shelfAnchors.set(opts.key, {
      position: new THREE.Vector3(...opts.position),
      rotationY: opts.rotationY,
      shelfWidth: w - 0.36,
      shelfHeights,
      forwardLocal: new THREE.Vector3(0, 0, 1),
    });
  }

  // North Core 4 Chapters (flanking the grand staircase cleanly on Ground Floor!)
  createShowcaseAlcove({
    key: 'hall-core-999:0',
    position: [-6.4, 0, -10.8],
    rotationY: 0.12,
    width: 2.3,
    title: '第一章 · AI 概念技能树',
    subtitle: '¥999 卷一 · ¥69 切片直通',
    accentHex: '#d8a962',
  });
  createShowcaseAlcove({
    key: 'hall-core-999:1',
    position: [-3.5, 0, -11.4],
    rotationY: 0.06,
    width: 2.3,
    title: '第二章 · 职场人经验提取',
    subtitle: '¥999 卷二 · 承接 ¥59 诊断',
    accentHex: '#d8a962',
  });
  createShowcaseAlcove({
    key: 'hall-core-999:2',
    position: [3.5, 0, -11.4],
    rotationY: -0.06,
    width: 2.3,
    title: '第三章 · 设计师学 AI',
    subtitle: 'A01 口播承接 · 支持单拆',
    accentHex: '#d8a962',
  });
  createShowcaseAlcove({
    key: 'hall-core-999:3',
    position: [6.4, 0, -10.8],
    rotationY: -0.12,
    width: 2.3,
    title: '第四章 · 产品化 / OPC',
    subtitle: '仅限 ¥999 全包（不单卖）',
    accentHex: '#d8a962',
  });

  // East Wing Showcase Alcoves (Right Wall Ground Floor: ¥69 Skill Tree + ¥59 Diagnosis)
  createShowcaseAlcove({
    key: 'wing-entry-69:0',
    position: [8.85, 0, -1.8],
    rotationY: -Math.PI / 2,
    width: 2.55,
    title: '启航馆 · ¥69 技能树 + FL88',
    subtitle: '107集原生内嵌 + Part 2试读',
    accentHex: '#d8a962',
  });
  createShowcaseAlcove({
    key: 'wing-entry-69:1',
    position: [8.85, 0, 1.8],
    rotationY: -Math.PI / 2,
    width: 2.55,
    title: '诊断室 · ¥59 诊断 / ¥199×1H',
    subtitle: '四处菜单露出 · 承接陪跑与蒸馏',
    accentHex: '#d8a962',
  });

  // West Wing Showcase Alcoves (Left Wall Ground Floor: ¥3288 Cohort + A01 Designer Shelf)
  createShowcaseAlcove({
    key: 'vault-flagship:0',
    position: [-8.85, 0, -1.8],
    rotationY: Math.PI / 2,
    width: 2.55,
    title: '陪跑营 · ¥3,288 实战落地',
    subtitle: '¥59 诊断后端承接 · Skill 与内容',
    accentHex: '#e0b366',
  });
  createShowcaseAlcove({
    key: 'vault-flagship:1',
    position: [-8.85, 0, 1.8],
    rotationY: Math.PI / 2,
    width: 2.55,
    title: 'A01 设计师独立专柜',
    subtitle: '99 mini · 399 Ultra · 599 AR77',
    accentHex: '#e0b366',
  });

  // Upper System Gallery Alcoves (2nd-Floor North Mezzanine: 双蒸馏系统)
  createShowcaseAlcove({
    key: 'gallery-system:0',
    position: [-3.5, 5.18, -11.55],
    rotationY: 0.08,
    width: 2.4,
    title: '第一套 · 蒸馏工作（内）',
    subtitle: '个人 AI 工作库 · 经验蒸馏 Skill',
    accentHex: '#d8a962',
  });
  createShowcaseAlcove({
    key: 'gallery-system:1',
    position: [3.5, 5.18, -11.55],
    rotationY: -0.08,
    width: 2.4,
    title: '第二套 · 蒸馏表达 Q 计划（外）',
    subtitle: '内容 AI 生产系统 · 账号资产',
    accentHex: '#d8a962',
  });

  // =========================================================================
  // 8. CENTRAL COMMUNAL READING TABLES, LESSON TABLETS & WARM BRASS LAMPS
  // =========================================================================
  const atriumSanctuary = new THREE.Group();
  atriumSanctuary.position.set(0, 0, 2.8);
  proceduralGroup.add(atriumSanctuary);

  // Textured charcoal wool rug beneath central reading table (matches Screenshot 1 & 2!)
  const rug = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(5.8, 0.025, 3.6)),
    trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x26201c,
        roughness: 0.94,
        metalness: 0.0,
      }),
    ),
  );
  rug.position.y = 0.02;
  rug.receiveShadow = true;
  atriumSanctuary.add(rug);

  // Grand Walnut Communal Reading Table
  const tableTop = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(4.6, 0.12, 1.9)),
    walnutMat,
  );
  tableTop.position.y = 0.94;
  tableTop.castShadow = !isSoftwareGl;
  tableTop.receiveShadow = true;
  atriumSanctuary.add(tableTop);

  // Warm recessed under-table accent glow bar (matches Screenshot 2!)
  const tableLed = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(4.2, 0.03, 0.04)),
    warmLedMat,
  );
  tableLed.position.set(0, 0.84, 0.92);
  atriumSanctuary.add(tableLed);

  // Sturdy architectural slab trestle legs
  [-1.95, 1.95].forEach((lx) => {
    const leg = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.9, 1.55)),
      walnutMat,
    );
    leg.position.set(lx, 0.45, 0);
    atriumSanctuary.add(leg);
  });

  // 3 Angled Glowing Free-Lesson Tablets (inspired by Screenshot 2!)
  const tabletSpecs = [
    { x: -1.15, label: 'Part 1 · 第一集', sub: 'AI 边界与提效逻辑' },
    { x: 0, label: 'Part 1 · 第二集', sub: '结构化指令实战' },
    { x: 1.15, label: 'Part 2 · 第一节', sub: '经验蒸馏与资产卡' },
  ];
  const tabBodyGeo = trackGeo(new THREE.BoxGeometry(0.82, 0.5, 0.035));
  const tabScreenGeo = trackGeo(new THREE.PlaneGeometry(0.75, 0.44));
  tabletSpecs.forEach((ts) => {
    const tg = new THREE.Group();
    tg.position.set(ts.x, 1.18, 0.54);
    tg.rotation.x = -0.68;

    tg.add(new THREE.Mesh(tabBodyGeo, blackenedSteelMat));
    const sTex = trackTex(createTabletScreenTexture(ts.label, ts.sub, maxAnisotropy));
    const scr = new THREE.Mesh(
      tabScreenGeo,
      trackMat(
        new THREE.MeshStandardMaterial({
          map: sTex,
          emissiveMap: sTex,
          emissive: 0xffffff,
          emissiveIntensity: 0.45,
          roughness: 0.2,
        }),
      ),
    );
    scr.position.z = 0.02;
    tg.add(scr);
    atriumSanctuary.add(tg);
  });

  // Sculptural Brass Dome Library Lamps on Central Table
  const addBrassDomeLamp = (parent: THREE.Group, x: number, y: number, z: number) => {
    const lg = new THREE.Group();
    lg.position.set(x, y, z);

    const base = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.14, 0.16, 0.04, 16)),
      brassMat,
    );
    base.position.y = 0.02;
    lg.add(base);

    const stem = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.018, 0.022, 0.48, 10)),
      brassMat,
    );
    stem.position.y = 0.26;
    lg.add(stem);

    const dome = new THREE.Mesh(
      trackGeo(
        new THREE.SphereGeometry(0.22, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
      ),
      brassMat,
    );
    dome.position.y = 0.44;
    lg.add(dome);

    const glow = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.075, 10, 10)),
      bulbGlowMat,
    );
    glow.position.y = 0.42;
    lg.add(glow);

    parent.add(lg);
  };

  addBrassDomeLamp(atriumSanctuary, -1.85, 1.0, -0.35);
  addBrassDomeLamp(atriumSanctuary, 1.85, 1.0, -0.35);

  // Warm reading point lights above central table
  [-1.7, 1.7].forEach((lx) => {
    const pt = new THREE.PointLight(0xffc675, 2.4, 9.5, 1.8);
    pt.position.set(lx, 1.65, 2.5);
    proceduralGroup.add(pt);
    lampLights.push(pt);
  });

  // Register atrium-free interactive course book anchor right on the central table
  shelfAnchors.set('atrium-free:0', {
    position: new THREE.Vector3(0, 0, 2.52),
    rotationY: 0,
    shelfWidth: 2.5,
    shelfHeights: [1.005],
    forwardLocal: new THREE.Vector3(0, 0, 1),
  });

  // Brass bookends flanking atrium free books
  [-1.22, 1.22].forEach((bx) => {
    const be = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.07, 0.42, 0.36)),
      brassMat,
    );
    be.position.set(bx, 1.21, -0.28);
    atriumSanctuary.add(be);
  });

  // Left & Right Long Nave Reading Tables + Library Chairs (matches Screenshot 1!)
  [-5.25, 5.25].forEach((tx) => {
    const desk = new THREE.Group();
    desk.position.set(tx, 0, 3.2);

    const top = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.55, 0.1, 4.4)),
      walnutMat,
    );
    top.position.y = 0.88;
    desk.add(top);

    [-1.85, 1.85].forEach((lz) => {
      const leg = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.25, 0.84, 0.12)),
        walnutMat,
      );
      leg.position.set(0, 0.42, lz);
      desk.add(leg);
    });

    addBrassDomeLamp(desk, 0, 0.93, -1.1);
    addBrassDomeLamp(desk, 0, 0.93, 1.1);

    // Sleek walnut & dark-leather library chairs
    [-1.1, 0, 1.1].forEach((cz) => {
      const chairX = tx < 0 ? 1.0 : -1.0;
      const seat = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.46, 0.06, 0.46)),
        oakMat,
      );
      seat.position.set(chairX, 0.46, cz);
      desk.add(seat);

      const back = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.06, 0.44, 0.44)),
        walnutMat,
      );
      back.position.set(chairX + (tx < 0 ? 0.22 : -0.22), 0.7, cz);
      desk.add(back);
    });

    // Soft contact shadow under side reading table
    const sh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.1, 5.6)),
      contactShadowMat,
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.016;
    desk.add(sh);

    proceduralGroup.add(desk);
  });

  // =========================================================================
  // 9. SUSPENDED VERTICAL GOLDEN PENDANT CHANDELIERS & SUBTLE ASTROLABE
  // =========================================================================
  // Slim vertical glowing gold pendant tubes in central nave (matches Screenshot 2!)
  const tubeSpecs: [number, number, number, number][] = [
    [-1.05, 5.6, -1.2, 5.2],
    [-0.5, 4.9, -1.6, 5.9],
    [0.0, 4.6, -1.3, 6.2],
    [0.52, 5.1, -1.65, 5.7],
    [1.08, 5.7, -1.25, 5.1],
  ];
  tubeSpecs.forEach(([px, py, pz, cLen]) => {
    const cord = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.008, 0.008, cLen, 6)),
      blackenedSteelMat,
    );
    cord.position.set(px, py + cLen / 2 + 0.45, pz);
    proceduralGroup.add(cord);

    const tube = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.95, 10)),
      warmLedMat,
    );
    tube.position.set(px, py, pz);
    proceduralGroup.add(tube);
  });

  // Refined overhead brass armillary centerpiece high in the glass vault
  const astrolabeRoot = new THREE.Group();
  astrolabeRoot.position.set(0, 9.6, -1.8);
  proceduralGroup.add(astrolabeRoot);

  const astrolabeOuter = new THREE.Group();
  const astrolabeInner = new THREE.Group();
  astrolabeRoot.add(astrolabeOuter);
  astrolabeRoot.add(astrolabeInner);

  astrolabeOuter.add(
    new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.35, 0.032, 10, 48)), brassMat),
  );
  const r2 = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.08, 0.024, 10, 44)),
    brassMat,
  );
  r2.rotation.x = Math.PI / 2.6;
  astrolabeOuter.add(r2);

  const r3 = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.76, 0.026, 10, 36)),
    blackenedSteelMat,
  );
  r3.rotation.y = Math.PI / 3;
  astrolabeInner.add(r3);

  // =========================================================================
  // 10. REFINED ORGANIC BOTANICAL OLIVE TREES (Alpha Leaf Cards — Zero Poly Blobs!)
  // =========================================================================
  const createBotanicalTree = (x: number, y: number, z: number, scale = 1) => {
    const tg = new THREE.Group();
    tg.position.set(x, y, z);
    tg.scale.setScalar(scale);

    // Sculpted dark stoneware planter pot
    const pot = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.42, 0.34, 0.68, 16)),
      architecturalConcreteMat,
    );
    pot.position.y = 0.34;
    tg.add(pot);

    // Slender organic forked olive trunk
    const trunk = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.035, 0.068, 1.85, 8)),
      walnutMat,
    );
    trunk.position.y = 1.48;
    trunk.rotation.z = 0.04;
    tg.add(trunk);

    const branch1 = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.022, 0.036, 1.1, 6)),
      walnutMat,
    );
    branch1.position.set(-0.24, 2.25, 0.1);
    branch1.rotation.z = 0.42;
    tg.add(branch1);

    const branch2 = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.022, 0.036, 1.1, 6)),
      walnutMat,
    );
    branch2.position.set(0.24, 2.3, -0.08);
    branch2.rotation.z = -0.38;
    tg.add(branch2);

    // 10 Crossed Alpha-Masked Botanical Olive Leaf Sprig Cards (airy, lush, photoreal!)
    const cardGeo = trackGeo(new THREE.PlaneGeometry(1.55, 1.55));
    const cardPlacements: [number, number, number, number, number, number][] = [
      [0, 2.85, 0, 0, 0, 1.15],
      [0, 2.85, 0, 0, Math.PI / 3, 1.15],
      [0, 2.85, 0, 0, (Math.PI * 2) / 3, 1.15],
      [-0.55, 2.45, 0.25, 0.12, 0.4, 0.92],
      [-0.55, 2.45, 0.25, -0.1, 1.9, 0.92],
      [0.55, 2.5, -0.2, -0.12, -0.5, 0.95],
      [0.55, 2.5, -0.2, 0.1, 1.1, 0.95],
      [0.1, 3.45, 0.12, 0.15, 0.7, 0.85],
      [0.1, 3.45, 0.12, -0.12, 2.2, 0.85],
      [0, 2.15, 0.45, 0.2, 0.1, 0.78],
    ];
    cardPlacements.forEach(([cx, cy, cz, rx, ry, cs]) => {
      const card = new THREE.Mesh(cardGeo, botanicalMat);
      card.position.set(cx, cy, cz);
      card.rotation.set(rx, ry, 0);
      card.scale.setScalar(cs);
      tg.add(card);
    });

    proceduralGroup.add(tg);
  };

  // Place lush architectural olive trees framing the grand staircase & aisle (matches Screenshot 1!)
  createBotanicalTree(-6.8, 0, 5.6, 0.95);
  createBotanicalTree(6.8, 0, 5.6, 0.95);
  createBotanicalTree(-2.45, 0, -3.4, 1.08);
  createBotanicalTree(2.45, 0, -3.4, 1.08);
  createBotanicalTree(-3.8, 5.18, -9.4, 0.86);
  createBotanicalTree(3.8, 5.18, -9.4, 0.86);

  // Warm atmospheric wing point lights (no shadow overhead, smooth specular wash!)
  const accentLights: [number, number, number, number][] = [
    [0, 5.6, -7.2, 4.2], // Grand Staircase & 999 Monument
    [-6.2, 4.2, 0.5, 2.8], // Left Wall Warm Wash
    [6.2, 4.2, 0.5, 2.8], // Right Wall Warm Wash
    [0, 9.6, -9.6, 3.8], // Upper Part 3 & Free 3 Lessons Crown
  ];
  accentLights.forEach(([lx, ly, lz, inten]) => {
    const pl = new THREE.PointLight(0xffc270, inten, 19, 1.55);
    pl.position.set(lx, ly, lz);
    proceduralGroup.add(pl);
    lampLights.push(pl);
  });

  // =========================================================================
  // 11. SUBTLE FLOATING GOLDEN DUST MOTES IN SKYLIGHT NAVE
  // =========================================================================
  const moteCount = 220;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = (((i * 73.1) % 16) - 8);
    motePositions[i * 3 + 1] = 1.1 + ((i * 1.87) % 10.5);
    motePositions[i * 3 + 2] = (((i * 41.7) % 18) - 10);
  }
  const moteGeo = trackGeo(new THREE.BufferGeometry());
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteMat = trackMat(
    new THREE.PointsMaterial({
      color: 0xf7d694,
      size: 0.055,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    }),
  );
  const dustMotes = new THREE.Points(moteGeo, moteMat);
  proceduralGroup.add(dustMotes);

  // =========================================================================
  // 12. INTERACTIVE COURSE BOOKS BUILDER
  // =========================================================================
  const pageBlockMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeee3ce,
      roughness: 0.88,
      metalness: 0.0,
    }),
  );

  let bookDynamicDisposables: {
    geos: THREE.BufferGeometry[];
    mats: THREE.Material[];
    texs: THREE.Texture[];
  } = { geos: [], mats: [], texs: [] };

  let interactiveBooks: InteractiveBookHandle[] = [];

  function rebuildBooks(
    books: CourseBook[],
    completedLessonIds: Set<string>,
  ): InteractiveBookHandle[] {
    while (booksGroup.children.length > 0) {
      booksGroup.remove(booksGroup.children[0]);
    }
    bookDynamicDisposables.geos.forEach((g) => g.dispose());
    bookDynamicDisposables.mats.forEach((m) => m.dispose());
    bookDynamicDisposables.texs.forEach((t) => t.dispose());
    bookDynamicDisposables = { geos: [], mats: [], texs: [] };

    const handles: InteractiveBookHandle[] = [];
    const buckets = new Map<string, CourseBook[]>();
    for (const b of books) {
      const anchorKey = `${b.wingId}:${b.bayIndex}`;
      const bucketKey = `${anchorKey}:${b.shelfRow}`;
      const arr = buckets.get(bucketKey) ?? [];
      arr.push(b);
      buckets.set(bucketKey, arr);
    }

    buckets.forEach((bucketBooks, bucketKey) => {
      const [wingId, bayIdxStr, rowStr] = bucketKey.split(':');
      const anchor =
        shelfAnchors.get(`${wingId}:${bayIdxStr}`) ??
        shelfAnchors.get(`${wingId}:0`);
      if (!anchor) return;

      const row = Math.min(
        Number(rowStr) || 0,
        anchor.shelfHeights.length - 1,
      );
      const shelfY = anchor.shelfHeights[row];
      const count = bucketBooks.length;
      const isAtrium = wingId === 'atrium-free';

      const gap = isAtrium ? 0.56 : 0.44;
      const totalSpan = (count - 1) * gap;

      bucketBooks.forEach((book, idx) => {
        const offsetX = -totalSpan / 2 + idx * gap;
        const bw = Math.max(0.24, Math.min(0.4, book.thickness));
        const bh = Math.max(0.92, Math.min(1.3, book.height));
        const bd = isAtrium ? 0.64 : 0.56;

        const completedCount = book.lessons.filter((l) =>
          completedLessonIds.has(l.id),
        ).length;
        const progressRatio =
          book.lessons.length > 0 ? completedCount / book.lessons.length : 0;

        const shelfQuat = new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(0, 1, 0),
          anchor.rotationY,
        );
        const localOffset = new THREE.Vector3(
          offsetX,
          shelfY + bh / 2,
          isAtrium ? 0.0 : 0.14,
        );
        const worldPos = localOffset.applyQuaternion(shelfQuat).add(anchor.position);
        const pullDir = new THREE.Vector3(0, 0, 1).applyQuaternion(shelfQuat).normalize();

        const bookGroup = new THREE.Group();
        bookGroup.position.copy(worldPos);
        bookGroup.quaternion.copy(shelfQuat);

        const spineTex = createBookSpineTexture(book, progressRatio, maxAnisotropy);
        const coverTex = createBookCoverTexture(book, maxAnisotropy);
        bookDynamicDisposables.texs.push(spineTex, coverTex);

        const spineMat = new THREE.MeshStandardMaterial({
          map: spineTex,
          roughness: 0.42,
          metalness: 0.14,
          emissive: new THREE.Color(book.accentColor),
          emissiveIntensity: 0.08,
        });
        const coverMat = new THREE.MeshStandardMaterial({
          map: coverTex,
          roughness: 0.5,
          metalness: 0.08,
        });
        const sideMat = new THREE.MeshStandardMaterial({
          color: book.spineColor,
          roughness: 0.54,
          metalness: 0.06,
        });
        bookDynamicDisposables.mats.push(spineMat, coverMat, sideMat);

        const bodyGeo = new THREE.BoxGeometry(bw, bh, bd);
        bookDynamicDisposables.geos.push(bodyGeo);
        const bodyMesh = new THREE.Mesh(bodyGeo, [
          coverMat,
          coverMat,
          pageBlockMat,
          sideMat,
          spineMat,
          pageBlockMat,
        ]);
        bodyMesh.castShadow = !isSoftwareGl;
        bodyMesh.receiveShadow = true;
        bookGroup.add(bodyMesh);

        const coverLipGeo = new THREE.BoxGeometry(bw + 0.018, 0.024, bd + 0.018);
        bookDynamicDisposables.geos.push(coverLipGeo);
        const topLip = new THREE.Mesh(coverLipGeo, sideMat);
        topLip.position.y = bh / 2 - 0.005;
        bookGroup.add(topLip);

        const botLip = new THREE.Mesh(coverLipGeo, sideMat);
        botLip.position.y = -bh / 2 + 0.005;
        bookGroup.add(botLip);

        const ribbonMat = new THREE.MeshStandardMaterial({
          color: progressRatio >= 1 ? 0xf5cd75 : 0xb83b28,
          emissive: progressRatio >= 1 ? 0xd9a036 : 0x3b120b,
          emissiveIntensity: progressRatio >= 1 ? 0.65 : 0.15,
          roughness: 0.35,
          metalness: 0.42,
        });
        bookDynamicDisposables.mats.push(ribbonMat);
        const ribbonGeo = new THREE.BoxGeometry(0.055, 0.19, 0.018);
        bookDynamicDisposables.geos.push(ribbonGeo);
        const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
        ribbonMesh.position.set(0, bh / 2 + 0.04, bd / 2 - 0.02);
        bookGroup.add(ribbonMesh);

        const hitGeo = new THREE.BoxGeometry(bw + 0.14, bh + 0.08, bd + 0.16);
        const hitMat = new THREE.MeshBasicMaterial({ visible: false });
        bookDynamicDisposables.geos.push(hitGeo);
        bookDynamicDisposables.mats.push(hitMat);
        const hitMesh = new THREE.Mesh(hitGeo, hitMat);
        hitMesh.layers.set(1);
        hitMesh.userData.bookId = book.id;
        bookGroup.add(hitMesh);

        booksGroup.add(bookGroup);

        const focusCam = worldPos
          .clone()
          .addScaledVector(pullDir, isAtrium ? 3.2 : 3.5);
        focusCam.y = worldPos.y + 0.38;
        const focusTarget = worldPos.clone().addScaledVector(pullDir, 0.16);

        handles.push({
          book,
          group: bookGroup,
          hitMesh,
          spineMaterial: spineMat,
          ribbonMesh,
          homePos: worldPos.clone(),
          pullDir,
          pullAmount: 0,
          focusCameraPos: focusCam,
          focusTargetPos: focusTarget,
          worldCenter: worldPos.clone(),
        });
      });
    });

    interactiveBooks = handles;
    return handles;
  }

  return {
    root,
    proceduralGroup,
    customModelGroup,
    booksGroup,
    astrolabeOuter,
    astrolabeInner,
    lanternGroups,
    dustMotes,
    interactiveBooks,
    lampLights,
    disposables: { geometries, materials, textures },
    rebuildBooks,
  };
}
