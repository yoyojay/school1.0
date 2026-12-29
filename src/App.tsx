import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  EyeOff,
  Layers,
  MapPin,
  Moon,
  RotateCcw,
  Sun,
  Upload,
  Users,
} from 'lucide-react';
import {
  INITIAL_BOOKS,
  LIBRARY_WINGS,
  type CourseBook,
  type LibraryWingId,
  type LightingMood,
} from './data/yojoLibrary';
import {
  INITIAL_CONTENT_REFLOW,
  INITIAL_HOMEWORK_QUEUE,
  INITIAL_REDEEM_CODES,
  INITIAL_SHOWCASE_WORKS,
  type ContentReflowItem,
  type HomeworkSubmissionItem,
  type RedeemCodeRecord,
  type ShowcaseWork,
} from './data/yojoEcosystem';
import { LibraryViewport } from './scene/LibraryViewport';
import { CourseReaderDrawer } from './components/CourseReaderDrawer';
import { ArchitectureBlueprintModal } from './components/ArchitectureBlueprintModal';
import { StudentHubModal } from './components/StudentHubModal';
import { OperationsStudioModal } from './components/OperationsStudioModal';

const STORAGE_KEYS = {
  books: 'yojo_aicademy_books_v4',
  completed: 'yojo_aicademy_completed_v4',
  notes: 'yojo_aicademy_notes_v4',
  homeworkMap: 'yojo_aicademy_hw_map_v4',
  homeworkQueue: 'yojo_aicademy_hw_queue_v4',
  unlocked: 'yojo_aicademy_unlocked_v4',
  codes: 'yojo_aicademy_codes_v4',
  showcase: 'yojo_aicademy_showcase_v4',
  reflow: 'yojo_aicademy_reflow_v4',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [books, setBooks] = useState<CourseBook[]>(() =>
    readStorage(STORAGE_KEYS.books, INITIAL_BOOKS),
  );
  const [completedList, setCompletedList] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.completed, ['f01-1']),
  );
  const [notesMap, setNotesMap] = useState<Record<string, string>>(() =>
    readStorage(STORAGE_KEYS.notes, {}),
  );
  const [homeworkMap, setHomeworkMap] = useState<Record<string, string>>(() =>
    readStorage(STORAGE_KEYS.homeworkMap, {}),
  );
  const [homeworkQueue, setHomeworkQueue] = useState<HomeworkSubmissionItem[]>(
    () => readStorage(STORAGE_KEYS.homeworkQueue, INITIAL_HOMEWORK_QUEUE),
  );
  const [unlockedList, setUnlockedList] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.unlocked, [
      'free-funnel-cta',
      'free-3-lessons',
      'free-evidence-ar77',
    ]),
  );
  const [redeemCodes, setRedeemCodes] = useState<RedeemCodeRecord[]>(() =>
    readStorage(STORAGE_KEYS.codes, INITIAL_REDEEM_CODES),
  );
  const [showcaseWorks, setShowcaseWorks] = useState<ShowcaseWork[]>(() =>
    readStorage(STORAGE_KEYS.showcase, INITIAL_SHOWCASE_WORKS),
  );
  const [contentReflow, setContentReflow] = useState<ContentReflowItem[]>(() =>
    readStorage(STORAGE_KEYS.reflow, INITIAL_CONTENT_REFLOW),
  );

  // 3D viewport & navigation state
  const [activeWing, setActiveWing] = useState<LibraryWingId>('overview');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [focusBookId, setFocusBookId] = useState<string | null>(null);
  const [focusCounter, setFocusCounter] = useState(0);
  const [lightingMood, setLightingMood] = useState<LightingMood>('warm-evening');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [customGlbUrl, setCustomGlbUrl] = useState<string | null>(null);
  const glbInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (customGlbUrl) URL.revokeObjectURL(customGlbUrl);
    };
  }, [customGlbUrl]);

  // Modals (none open on arrival!)
  const [blueprintModal, setBlueprintModal] = useState<{
    open: boolean;
    tab: 'funnel' | 'server' | 'formats';
  }>({ open: false, tab: 'funnel' });
  const [studentModal, setStudentModal] = useState<{
    open: boolean;
    tab: 'courses' | 'redeem' | 'homework' | 'showcase' | 'qa';
  }>({ open: false, tab: 'courses' });
  const [opsModal, setOpsModal] = useState<{
    open: boolean;
    tab: 'publish' | 'codes' | 'learners' | 'reviews' | 'reflow';
    editBookId?: string | null;
  }>({ open: false, tab: 'publish', editBookId: null });

  // Persist to localStorage
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.books, JSON.stringify(books));
  }, [books]);
  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEYS.completed,
      JSON.stringify(completedList),
    );
  }, [completedList]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notesMap));
  }, [notesMap]);
  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEYS.homeworkMap,
      JSON.stringify(homeworkMap),
    );
  }, [homeworkMap]);
  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEYS.homeworkQueue,
      JSON.stringify(homeworkQueue),
    );
  }, [homeworkQueue]);
  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEYS.unlocked,
      JSON.stringify(unlockedList),
    );
  }, [unlockedList]);
  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEYS.codes,
      JSON.stringify(redeemCodes),
    );
  }, [redeemCodes]);
  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEYS.showcase,
      JSON.stringify(showcaseWorks),
    );
  }, [showcaseWorks]);
  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEYS.reflow,
      JSON.stringify(contentReflow),
    );
  }, [contentReflow]);

  // Keyboard shortcut 'H' for Zen / Cinema collapse of bottom dock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'h' || e.key === 'H') {
        setDockCollapsed((v) => !v);
      } else if (e.key === 'Escape') {
        setSelectedBookId(null);
        setBlueprintModal((s) => ({ ...s, open: false }));
        setStudentModal((s) => ({ ...s, open: false }));
        setOpsModal((s) => ({ ...s, open: false }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const completedLessonIds = useMemo(
    () => new Set(completedList),
    [completedList],
  );
  const unlockedBookIds = useMemo(() => new Set(unlockedList), [unlockedList]);

  const selectedBook = useMemo(
    () => books.find((b) => b.id === selectedBookId) ?? null,
    [books, selectedBookId],
  );

  const activeWingObj = useMemo(
    () => LIBRARY_WINGS.find((w) => w.id === activeWing) ?? LIBRARY_WINGS[0],
    [activeWing],
  );

  const handleSelectWing = useCallback((wingId: LibraryWingId) => {
    setFocusBookId(null);
    setSelectedBookId(null);
    setActiveWing(wingId);
  }, []);

  const handleFocusBook = useCallback(
    (bookId: string) => {
      const target = books.find((b) => b.id === bookId);
      if (target) {
        setActiveWing(target.wingId);
      }
      setSelectedBookId(bookId);
      setFocusBookId(bookId);
      setFocusCounter((c) => c + 1);
    },
    [books],
  );

  const handleToggleLessonComplete = useCallback(
    (lessonId: string, forceComplete?: boolean) => {
      setCompletedList((prev) => {
        const exists = prev.includes(lessonId);
        if (forceComplete) {
          return exists ? prev : [...prev, lessonId];
        }
        return exists
          ? prev.filter((id) => id !== lessonId)
          : [...prev, lessonId];
      });
    },
    [],
  );

  const handleSaveHomeworkFromReader = useCallback(
    (lessonId: string, content: string) => {
      setHomeworkMap((prev) => ({ ...prev, [lessonId]: content }));
      const book = books.find((b) => b.lessons.some((l) => l.id === lessonId));
      const lesson = book?.lessons.find((l) => l.id === lessonId);
      if (book && lesson) {
        setHomeworkQueue((prev) => [
          {
            id: `hw-${Date.now()}`,
            studentName: '当前体验学员',
            lessonId,
            lessonTitle: lesson.title,
            bookId: book.id,
            bookTitle: book.title,
            content,
            submittedAt: new Date().toLocaleString('zh-CN', { hour12: false }),
            reviewStatus: 'pending',
          },
          ...prev,
        ]);
      }
    },
    [books],
  );

  const handleSubmitHomeworkFromHub = useCallback(
    (
      book: CourseBook,
      lessonId: string,
      lessonTitle: string,
      content: string,
    ) => {
      setHomeworkMap((prev) => ({ ...prev, [lessonId]: content }));
      setHomeworkQueue((prev) => [
        {
          id: `hw-${Date.now()}`,
          studentName: '当前体验学员',
          lessonId,
          lessonTitle,
          bookId: book.id,
          bookTitle: book.title,
          content,
          submittedAt: new Date().toLocaleString('zh-CN', { hour12: false }),
          reviewStatus: 'pending',
        },
        ...prev,
      ]);
    },
    [],
  );

  const handleRedeemCode = useCallback(
    (code: string): { ok: boolean; message: string } => {
      const target = redeemCodes.find((r) => r.code.toUpperCase() === code);
      if (!target) {
        return { ok: false, message: `未找到卡密 ${code}，请检查拼写或前往运营后台生成。` };
      }
      if (target.status === 'revoked') {
        return { ok: false, message: `卡密 ${code} 已被运营后台作废。` };
      }
      if (target.status === 'redeemed') {
        return { ok: false, message: `卡密 ${code} 已被核销，不可重复使用。` };
      }
      setRedeemCodes((prev) =>
        prev.map((r) =>
          r.code === target.code
            ? { ...r, status: 'redeemed', redeemedBy: '当前体验学员' }
            : r,
        ),
      );
      setUnlockedList((prev) =>
        Array.from(new Set([...prev, ...target.unlockBookIds])),
      );
      return {
        ok: true,
        message: `核销成功！已开通「${target.label}」（共 ${target.unlockBookIds.length} 卷课程权限）。`,
      };
    },
    [redeemCodes],
  );

  const handleReviewHomework = useCallback(
    (id: string, status: 'approved' | 'featured', feedback: string) => {
      const target = homeworkQueue.find((h) => h.id === id);
      setHomeworkQueue((prev) =>
        prev.map((h) =>
          h.id === id
            ? { ...h, reviewStatus: status, mentorFeedback: feedback }
            : h,
        ),
      );
      if (status === 'featured' && target) {
        setShowcaseWorks((prev) => [
          {
            id: `work-${Date.now()}`,
            author: target.studentName,
            role: 'YojoAicademy 学员',
            title: `${target.bookTitle} · 精选实战作品`,
            courseLabel: target.bookTitle,
            linkedBookId: target.bookId,
            summary: target.content,
            outcome: '经小宙老师审核精选，已同步至内容回流池',
            reflowedToContent: true,
            createdAt: new Date().toISOString().slice(0, 10),
          },
          ...prev,
        ]);
        setContentReflow((prev) => [
          {
            id: `rf-${Date.now()}`,
            sourceType: '学员作业',
            title: `经验蒸馏案例：${target.studentName} 在「${target.bookTitle}」完成实战交付`,
            targetChannel: '小红书图文（AI资讯）',
            ctaDestination: '评论「AI学习」→ 微信免费群领职场人版飞书 + 3 节免费课',
            status: 'draft',
          },
          ...prev,
        ]);
      }
    },
    [homeworkQueue],
  );

  const activeWingBooks = useMemo(() => {
    const published = books.filter((b) => b.publishStatus === 'published');
    if (activeWing === 'overview') {
      return published.filter((b) =>
        ['free-3-lessons', 'entry-69-skilltree', 'core-ch1-ai'].includes(b.id),
      );
    }
    return published.filter((b) => b.wingId === activeWing);
  }, [books, activeWing]);

  const learningMapItems: {
    num: string;
    title: string;
    sub: string;
    wingId: LibraryWingId;
    bookId?: string;
  }[] = [
    {
      num: '01',
      title: 'Part 1',
      sub: 'AI 概念基础',
      wingId: 'hall-core-999',
      bookId: 'core-ch1-ai',
    },
    {
      num: '02',
      title: 'Part 2',
      sub: '中年职场人 AI',
      wingId: 'hall-core-999',
      bookId: 'hall-ch2-midlife',
    },
    {
      num: '03',
      title: 'Part 3',
      sub: '设计师学 AI',
      wingId: 'hall-core-999',
      bookId: 'core-ch3-design',
    },
    {
      num: '04',
      title: '999 四章',
      sub: '核心体系全包',
      wingId: 'hall-core-999',
    },
    {
      num: '05',
      title: '69 技能树',
      sub: '107集原生课',
      wingId: 'wing-entry-69',
      bookId: 'entry-69-skilltree',
    },
    {
      num: '06',
      title: 'FL88 & 59',
      sub: '加课与经验诊断',
      wingId: 'wing-entry-69',
      bookId: 'entry-59-diagnosis',
    },
    {
      num: '07',
      title: '陪跑 & A01',
      sub: '3288 · 设计师柜',
      wingId: 'vault-flagship',
    },
    {
      num: '08',
      title: '双蒸馏阁',
      sub: '工作库 · Q计划',
      wingId: 'gallery-system',
    },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#120d0a] text-[#f4ede2]">
      {/* 1. FULL-VIEWPORT 3D 藏经阁 SCENE */}
      <LibraryViewport
        books={books}
        activeWing={activeWing}
        selectedBookId={selectedBookId}
        focusBookId={focusBookId}
        focusCounter={focusCounter}
        lightingMood={lightingMood}
        completedLessonIds={completedLessonIds}
        customGlbUrl={customGlbUrl}
        onSelectBook={handleFocusBook}
      />

      {/* 2. TOP NAVIGATION BAR (Reference Lacquer + Vermilion + Gold Contract) */}
      <header className="pointer-events-auto fixed top-0 right-0 left-0 z-30 flex items-center justify-between gap-4 border-b border-[#d8a962]/18 bg-[#120d0a]/92 px-5 py-3">
        {/* Left: Geometric YOJO Vermilion/Ivory Emblem + Wordmark */}
        <button
          type="button"
          onClick={() => handleSelectWing('overview')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M4 5L14 17V27H10V18.5L1 7.5L4 5Z" fill="#f4ede2" />
            <path d="M28 5L18 17V27H22V18.5L31 7.5L28 5Z" fill="#c8432b" />
            <rect x="14.5" y="5" width="3" height="7" fill="#d8a962" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-[17px] font-semibold tracking-tight text-[#f8f1e5]">
              YojoAicademy
            </span>
            <span className="mt-0.5 text-[10px] tracking-[0.14em] text-[#b4a696]">
              3D 藏经阁学习中心
            </span>
          </div>
        </button>

        {/* Center: Clean Editorial Nav Links */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-[#cfc2b2] md:flex">
          <button
            type="button"
            onClick={() => handleSelectWing('overview')}
            className={`relative py-1 transition-colors hover:text-[#f8f1e5] whitespace-nowrap shrink-0 ${
              activeWing === 'overview' && !selectedBookId ? 'text-[#f8f1e5]' : ''
            }`}
          >
            <span>首页</span>
            {activeWing === 'overview' && !selectedBookId && (
              <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#c8432b]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleFocusBook('free-3-lessons')}
            className={`relative py-1 transition-colors hover:text-[#f8f1e5] whitespace-nowrap shrink-0 ${
              selectedBookId === 'free-3-lessons' || activeWing === 'atrium-free'
                ? 'text-[#f8f1e5]'
                : ''
            }`}
          >
            <span>免费三节</span>
            {(selectedBookId === 'free-3-lessons' || activeWing === 'atrium-free') && (
              <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#c8432b]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleFocusBook('entry-69-skilltree')}
            className={`relative py-1 transition-colors hover:text-[#f8f1e5] whitespace-nowrap shrink-0 ${
              selectedBookId === 'entry-69-skilltree' ? 'text-[#f8f1e5]' : ''
            }`}
          >
            <span>¥69 技能树</span>
            {selectedBookId === 'entry-69-skilltree' && (
              <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#c8432b]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleSelectWing('hall-core-999')}
            className={`relative py-1 transition-colors hover:text-[#f8f1e5] whitespace-nowrap shrink-0 ${
              activeWing === 'hall-core-999' && !selectedBookId ? 'text-[#f8f1e5]' : ''
            }`}
          >
            <span>¥999 四章</span>
            {activeWing === 'hall-core-999' && !selectedBookId && (
              <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#c8432b]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setBlueprintModal({ open: true, tab: 'funnel' })}
            className="py-1 transition-colors hover:text-[#f8f1e5] whitespace-nowrap shrink-0"
          >
            架构蓝图
          </button>
          <button
            type="button"
            onClick={() =>
              setOpsModal({ open: true, tab: 'publish', editBookId: null })
            }
            className="py-1 transition-colors hover:text-[#f8f1e5] whitespace-nowrap shrink-0"
          >
            运营后台
          </button>
        </nav>

        {/* Right: GLB Model Slot + Ambient Light Toggle + Immersive Toggle + Capsule Student Login CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <input
            ref={glbInputRef}
            type="file"
            accept=".glb,.gltf"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              if (customGlbUrl) URL.revokeObjectURL(customGlbUrl);
              setCustomGlbUrl(URL.createObjectURL(file));
              e.target.value = '';
            }}
          />
          {customGlbUrl ? (
            <button
              type="button"
              onClick={() => {
                URL.revokeObjectURL(customGlbUrl);
                setCustomGlbUrl(null);
              }}
              title="恢复默认建筑书馆场景"
              className="hidden h-8 items-center gap-1 rounded-full border border-[#c8432b]/60 bg-[#2a1510] px-2.5 text-[11px] text-[#f6d6ce] transition-colors hover:bg-[#3a1c15] xl:flex whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>恢复默认馆</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => glbInputRef.current?.click()}
              title="导入小宙老师 Blender/D5 烘焙精模 (.glb)"
              className="hidden h-8 items-center gap-1 rounded-full border border-[#d8a962]/25 bg-[#1a1410] px-2.5 text-[11px] text-[#c8baa8] transition-colors hover:border-[#d8a962]/55 hover:text-[#f8f1e5] xl:flex whitespace-nowrap shrink-0"
            >
              <Upload className="h-3.5 w-3.5 text-[#d8a962]" />
              <span>导入精模 .glb</span>
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              setLightingMood((m) =>
                m === 'warm-evening' ? 'morning-sun' : 'warm-evening',
              )
            }
            title={lightingMood === 'warm-evening' ? '切换晨光氛围' : '切换暖灯藏经阁'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d8a962]/25 bg-[#1a1410] text-[#d8a962] transition-colors hover:border-[#d8a962]/60"
          >
            {lightingMood === 'warm-evening' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            title="切换沉浸视野 (快捷键 H)"
            className="hidden h-8 items-center gap-1 rounded-full border border-[#d8a962]/25 bg-[#1a1410] px-2.5 text-[11px] text-[#c8baa8] transition-colors hover:border-[#d8a962]/55 hover:text-[#f8f1e5] sm:flex whitespace-nowrap shrink-0"
          >
            {dockCollapsed ? (
              <>
                <Eye className="h-3.5 w-3.5 text-[#d8a962]" />
                <span>显示导览</span>
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5 text-[#d8a962]" />
                <span>沉浸视野</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setStudentModal({ open: true, tab: 'courses' })}
            className="flex items-center gap-1.5 rounded-full border border-[#d8a962]/40 bg-[#1a1410] px-3.5 py-1.5 text-xs font-medium text-[#f8f1e5] transition-colors hover:border-[#d8a962] hover:bg-[#241b15] whitespace-nowrap shrink-0"
          >
            <span>学员中心</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#d8a962]" />
          </button>
        </div>
      </header>

      {/* 3. LEFT FLOATING "LEARNING MAP | 分区导览" PANEL (Reference Screenshot 1 & 3) */}
      {!dockCollapsed && (
        <aside className="pointer-events-auto fixed top-[74px] left-5 z-20 hidden w-[212px] flex-col overflow-hidden rounded-xl border border-[#d8a962]/24 bg-[#14100d]/92 shadow-2xl md:flex">
          <div className="border-b border-[#d8a962]/15 px-4 py-3">
            <div className="font-mono text-[10px] tracking-[0.18em] text-[#a69888]">
              LEARNING MAP
            </div>
            <div className="mt-1 flex items-center gap-2 font-serif text-sm font-semibold text-[#f8f1e5]">
              <span className="h-3.5 w-[2px] bg-[#c8432b]" />
              <span>分区导览</span>
            </div>
          </div>

          <div className="divide-y divide-[#d8a962]/10 py-1">
            {learningMapItems.map((item) => {
              const isSelected =
                (item.bookId && selectedBookId === item.bookId) ||
                (!item.bookId && activeWing === item.wingId && !selectedBookId);
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    if (item.bookId) {
                      handleFocusBook(item.bookId);
                    } else {
                      handleSelectWing(item.wingId);
                    }
                  }}
                  className={`flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#251a14] text-[#f8f1e5]'
                      : 'text-[#cfc2b2] hover:bg-[#1e1712] hover:text-[#f8f1e5]'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`mt-0.5 font-mono text-[11px] font-semibold shrink-0 ${
                        isSelected ? 'text-[#e05740]' : 'text-[#b83b28]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium text-[#f4ede2]">
                        {item.title}
                      </div>
                      <div className="truncate text-[11px] text-[#9f9181]">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#8b7d6d]" />
                </button>
              );
            })}
          </div>
        </aside>
      )}

      {/* 4. BOTTOM-LEFT VERMILION SIGNATURE CTA ANCHOR (Reference Screenshot 1 & 2) */}
      {!dockCollapsed && (
        <div className="pointer-events-auto fixed bottom-6 left-5 z-20 hidden flex-col items-start gap-2 md:flex">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleFocusBook('free-3-lessons')}
              className="flex items-center gap-2.5 rounded-lg bg-[#b83b28] px-5 py-2.5 text-sm font-semibold text-[#fff5e8] shadow-xl transition-colors hover:bg-[#cc4631] whitespace-nowrap shrink-0"
            >
              <span>开始免费三节</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleFocusBook('entry-69-skilltree')}
              className="flex items-center gap-2 rounded-lg border border-[#d8a962]/35 bg-[#15110e]/92 px-3.5 py-2.5 text-xs font-medium text-[#f4ede2] transition-colors hover:border-[#d8a962] hover:bg-[#221a14] whitespace-nowrap shrink-0"
            >
              <span className="rounded bg-[#b83b28] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#fff5e8]">
                69
              </span>
              <span>107集技能树</span>
            </button>
          </div>
          <div className="flex items-center gap-2 pl-0.5 font-mono text-[10px] tracking-[0.18em] text-[#b4a695]">
            <span className="h-[1px] w-6 bg-[#d8a962]/70" />
            <span>START YOUR FREE 3 LESSONS</span>
          </div>
        </div>
      )}

      {/* 5. RIGHT FLOATING "COURSE INFO | 课程信息" CARD (Reference Screenshot 1 — Auto-hides when book drawer opens!) */}
      {!dockCollapsed && !selectedBook && (
        <aside className="pointer-events-auto fixed right-5 bottom-6 z-20 hidden w-[264px] overflow-hidden rounded-xl border border-[#d8a962]/24 bg-[#14100d]/92 p-4 shadow-2xl lg:block">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-mono text-[10px] tracking-[0.18em] text-[#a69888]">
                COURSE INFO
              </div>
              <div className="mt-0.5 flex items-center gap-1.5 font-serif text-sm font-semibold text-[#f8f1e5]">
                <span>课程信息</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#a33529] font-serif text-[10px] text-[#f8ead2]">
                  藏
                </span>
              </div>
            </div>
            <span className="font-mono text-[11px] text-[#d8a962]">
              {activeWingObj.priceRange.split('·')[0].trim()}
            </span>
          </div>

          {/* Active Wing Summary Block */}
          <div className="mt-3 rounded-lg border border-[#d8a962]/18 bg-[#1b1511] p-3">
            <div className="font-serif text-xs font-semibold text-[#f6eee2]">
              {activeWingObj.name}
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-[#b4a696] line-clamp-2">
              {activeWingObj.description}
            </p>
          </div>

          {/* 4 Reference Metric Rows */}
          <div className="mt-3 space-y-2 border-b border-[#d8a962]/14 pb-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[#a69888]">
                <Clock className="h-3.5 w-3.5 text-[#d8a962]" />
                <span>免费三节试听</span>
              </span>
              <span className="font-mono text-[#f4ede2]">3 节 / 90 分钟</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[#a69888]">
                <BookOpen className="h-3.5 w-3.5 text-[#d8a962]" />
                <span>¥69 原生技能树</span>
              </span>
              <span className="font-mono text-[#f4ede2]">9 阶段 · 107 集</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[#a69888]">
                <Users className="h-3.5 w-3.5 text-[#d8a962]" />
                <span>适合人群</span>
              </span>
              <span className="text-[#f4ede2]">中年职场 / 设计师</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[#a69888]">
                <MapPin className="h-3.5 w-3.5 text-[#d8a962]" />
                <span>学习形态</span>
              </span>
              <span className="text-[#f4ede2]">3D 藏经阁 + HTML</span>
            </div>
          </div>

          {/* Quick Open Books in Current Wing */}
          <div className="mt-3 space-y-1.5">
            {activeWingBooks.slice(0, 3).map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => handleFocusBook(b.id)}
                className="flex w-full items-center justify-between gap-2 rounded-md border border-[#d8a962]/15 bg-[#1b1511] px-2.5 py-1.5 text-left text-[11px] text-[#e5dacb] transition-colors hover:border-[#d8a962]/50 hover:text-white"
              >
                <span className="truncate">{b.title}</span>
                <ChevronRight className="h-3 w-3 shrink-0 text-[#d8a962]" />
              </button>
            ))}
          </div>
        </aside>
      )}

      {/* 6. MOBILE BOTTOM NAVIGATION BAR (Reference Screenshot 4) */}
      <nav className="pointer-events-auto fixed right-0 bottom-0 left-0 z-30 flex items-center justify-around border-t border-[#d8a962]/20 bg-[#120d0a]/96 px-2 py-2 md:hidden">
        <button
          type="button"
          onClick={() => handleSelectWing('overview')}
          className={`flex flex-col items-center gap-0.5 text-[11px] ${
            activeWing === 'overview' && !selectedBookId
              ? 'text-[#e05740]'
              : 'text-[#b4a696]'
          }`}
        >
          <Compass className="h-4 w-4" />
          <span>藏经阁</span>
        </button>
        <button
          type="button"
          onClick={() => handleFocusBook('free-3-lessons')}
          className={`flex flex-col items-center gap-0.5 text-[11px] ${
            selectedBookId === 'free-3-lessons' ? 'text-[#e05740]' : 'text-[#b4a696]'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span>免费三节</span>
        </button>
        <button
          type="button"
          onClick={() => handleFocusBook('entry-69-skilltree')}
          className={`flex flex-col items-center gap-0.5 text-[11px] ${
            selectedBookId === 'entry-69-skilltree' ? 'text-[#e05740]' : 'text-[#b4a696]'
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>69技能树</span>
        </button>
        <button
          type="button"
          onClick={() => setStudentModal({ open: true, tab: 'courses' })}
          className="flex flex-col items-center gap-0.5 text-[11px] text-[#b4a696]"
        >
          <Users className="h-4 w-4" />
          <span>我的书架</span>
        </button>
      </nav>

      {/* 5. ADAPTIVE COURSE BOOK READER (Opens on 3D Book Click) */}
      {selectedBook && (
        <CourseReaderDrawer
          book={selectedBook}
          completedLessonIds={completedLessonIds}
          homeworkMap={homeworkMap}
          noteText={notesMap[selectedBook.id] ?? ''}
          onToggleLessonComplete={handleToggleLessonComplete}
          onSaveHomework={handleSaveHomeworkFromReader}
          onSaveNote={(bookId, text) =>
            setNotesMap((prev) => ({ ...prev, [bookId]: text }))
          }
          onJumpToBook={handleFocusBook}
          onOpenInStudio={(bookId) => {
            setSelectedBookId(null);
            setOpsModal({ open: true, tab: 'publish', editBookId: bookId });
          }}
          onClose={() => setSelectedBookId(null)}
        />
      )}

      {/* 6. ARCHITECTURE BLUEPRINT & SERVER SEPARATION MODAL */}
      {blueprintModal.open && (
        <ArchitectureBlueprintModal
          books={books}
          initialTab={blueprintModal.tab}
          onFocusWing={handleSelectWing}
          onFocusBook={handleFocusBook}
          onOpenStudio={() =>
            setOpsModal({ open: true, tab: 'publish', editBookId: null })
          }
          onClose={() => setBlueprintModal((s) => ({ ...s, open: false }))}
        />
      )}

      {/* 7. STUDENT HUB MODAL (卡密开通 · 我的课程 · 作业 · 作品墙 · 直播答疑 · 福利与数字员工超市) */}
      {studentModal.open && (
        <StudentHubModal
          books={books}
          initialTab={studentModal.tab}
          completedLessonIds={completedLessonIds}
          unlockedBookIds={unlockedBookIds}
          redeemCodes={redeemCodes}
          homeworkQueue={homeworkQueue}
          showcaseWorks={showcaseWorks}
          onRedeemCode={handleRedeemCode}
          onSubmitHomework={handleSubmitHomeworkFromHub}
          onPublishShowcase={(work) =>
            setShowcaseWorks((prev) => [
              {
                ...work,
                id: `work-${Date.now()}`,
                createdAt: new Date().toISOString().slice(0, 10),
                reflowedToContent: false,
              },
              ...prev,
            ])
          }
          onFocusBook={handleFocusBook}
          onClose={() => setStudentModal((s) => ({ ...s, open: false }))}
        />
      )}

      {/* 8. OPERATIONS & COURSE PUBLISHING STUDIO MODAL */}
      {opsModal.open && (
        <OperationsStudioModal
          books={books}
          initialTab={opsModal.tab}
          initialEditBookId={opsModal.editBookId}
          redeemCodes={redeemCodes}
          homeworkQueue={homeworkQueue}
          contentReflow={contentReflow}
          onSaveBook={(updated) =>
            setBooks((prev) =>
              prev.map((b) => (b.id === updated.id ? updated : b)),
            )
          }
          onCreateBook={(created) => setBooks((prev) => [created, ...prev])}
          onGenerateCode={(record) =>
            setRedeemCodes((prev) => [record, ...prev])
          }
          onRevokeCode={(code) =>
            setRedeemCodes((prev) =>
              prev.map((r) =>
                r.code === code ? { ...r, status: 'revoked' } : r,
              ),
            )
          }
          onReviewHomework={handleReviewHomework}
          onAddReflowItem={(item) =>
            setContentReflow((prev) => [
              { ...item, id: `rf-${Date.now()}` },
              ...prev,
            ])
          }
          onToggleReflowStatus={(id) =>
            setContentReflow((prev) =>
              prev.map((r) =>
                r.id === id
                  ? {
                      ...r,
                      status: r.status === 'published' ? 'draft' : 'published',
                    }
                  : r,
              ),
            )
          }
          onFocusBookIn3D={handleFocusBook}
          onClose={() => setOpsModal((s) => ({ ...s, open: false }))}
        />
      )}
    </div>
  );
}
