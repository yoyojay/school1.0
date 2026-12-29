import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Layers,
  Lock,
  Monitor,
  Pause,
  Play,
  Send,
  ShieldCheck,
  Smartphone,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  ACCESS_POLICY_LABEL,
  LESSON_FORMAT_LABEL,
  detectLessonFormat,
  type CourseBook,
  type CourseLesson,
} from '../data/yojoLibrary';
import { NativeSkillTreePlayer } from './NativeSkillTreePlayer';

interface CourseReaderDrawerProps {
  book: CourseBook;
  completedLessonIds: Set<string>;
  homeworkMap: Record<string, string>;
  noteText: string;
  onToggleLessonComplete: (lessonId: string, forceComplete?: boolean) => void;
  onSaveHomework: (lessonId: string, content: string) => void;
  onSaveNote: (bookId: string, content: string) => void;
  onJumpToBook: (bookId: string) => void;
  onOpenInStudio: (bookId: string) => void;
  onClose: () => void;
}

export function CourseReaderDrawer({
  book,
  completedLessonIds,
  homeworkMap,
  noteText,
  onToggleLessonComplete,
  onSaveHomework,
  onSaveNote,
  onJumpToBook,
  onOpenInStudio,
  onClose,
}: CourseReaderDrawerProps) {
  const hasNativeSkillTree = Boolean(book.openSource);
  const [skillTreeMode, setSkillTreeMode] = useState<'native-107' | 'yojo-modules'>(
    hasNativeSkillTree ? 'native-107' : 'yojo-modules',
  );
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [previewMobile, setPreviewMobile] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(18);
  const [copiedPromptIdx, setCopiedPromptIdx] = useState<number | null>(null);
  const [sandboxSyncedLessonId, setSandboxSyncedLessonId] = useState<string | null>(null);
  const [homeworkDraft, setHomeworkDraft] = useState('');
  const [homeworkSavedBanner, setHomeworkSavedBanner] = useState(false);

  const activeLesson: CourseLesson | undefined =
    book.lessons[activeLessonIndex] ?? book.lessons[0];

  // Reset state when switching books
  useEffect(() => {
    setSkillTreeMode(book.openSource ? 'native-107' : 'yojo-modules');
    setActiveLessonIndex(0);
    setIsPlaying(false);
    setVideoProgress(18);
    setSandboxSyncedLessonId(null);
  }, [book.id, book.openSource]);

  useEffect(() => {
    setIsPlaying(false);
    setVideoProgress(18);
    setHomeworkSavedBanner(false);
    if (activeLesson) {
      setHomeworkDraft(homeworkMap[activeLesson.id] ?? '');
    }
  }, [activeLesson?.id, homeworkMap]);

  // Simulate video playback scrubber for YOJO modular lessons
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setVideoProgress((p) => {
        if (p >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return p + 1.5;
      });
    }, 350);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  // Listen to real postMessage completion events from isolated HTML sandbox iframe
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!activeLesson?.htmlPackage) return;
      const payload = event.data;
      if (
        payload &&
        typeof payload === 'object' &&
        payload.type === activeLesson.htmlPackage.completionEventKey
      ) {
        setSandboxSyncedLessonId(activeLesson.id);
        onToggleLessonComplete(activeLesson.id, true);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [activeLesson, onToggleLessonComplete]);

  const completedCount = book.lessons.filter((l) =>
    completedLessonIds.has(l.id),
  ).length;
  const format = activeLesson ? detectLessonFormat(activeLesson) : 'doc-file';

  const handleCopyPrompt = (content: string, idx: number) => {
    navigator.clipboard?.writeText(content).catch(() => {});
    setCopiedPromptIdx(idx);
    window.setTimeout(() => setCopiedPromptIdx(null), 1600);
  };

  const handleSubmitHomework = () => {
    if (!activeLesson || !homeworkDraft.trim()) return;
    onSaveHomework(activeLesson.id, homeworkDraft.trim());
    onToggleLessonComplete(activeLesson.id, true);
    setHomeworkSavedBanner(true);
    window.setTimeout(() => setHomeworkSavedBanner(false), 2400);
  };

  const isWideSkillTree = hasNativeSkillTree && skillTreeMode === 'native-107' && !previewMobile;

  return (
    <aside
      aria-label="课程卷宗阅读器"
      className={`fixed top-16 right-4 bottom-6 z-40 flex flex-col overflow-hidden rounded-xl border border-[#d8a962]/28 bg-[#15110e]/97 text-[#f4ede2] shadow-2xl transition-[width] duration-200 ${
        isWideSkillTree
          ? 'w-[min(760px,calc(100vw-2rem))]'
          : 'w-[min(580px,calc(100vw-2rem))]'
      }`}
    >
      {/* Top Book Header */}
      <div className="flex items-start justify-between gap-4 border-b border-[#d8a962]/16 px-5 py-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#b4a899]">
            <span className="rounded bg-[#b83b28] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#fff5e8]">
              {book.callNumber}
            </span>
            <span>{book.tierName}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#e8c682]">{book.priceLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{book.currentVersion}</span>
          </div>
          <h2 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-[#f8f3eb]">
            {book.title}
          </h2>
          <p className="mt-0.5 text-xs text-[#b4a899]">
            {ACCESS_POLICY_LABEL[book.accessPolicy]}
            {!hasNativeSkillTree &&
              ` · 进度 ${completedCount}/${book.lessons.length} 节`}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPreviewMobile((v) => !v)}
            title={previewMobile ? '切换回桌面宽版' : '切换手机 375px 预览'}
            className="flex items-center gap-1.5 rounded-lg border border-[#d8a962]/25 bg-[#211b16] px-2.5 py-1.5 text-xs text-[#e5d8c6] transition-colors hover:border-[#d8a962]/55 hover:text-white whitespace-nowrap shrink-0"
          >
            {previewMobile ? (
              <>
                <Monitor className="h-3.5 w-3.5" />
                <span>宽版</span>
              </>
            ) : (
              <>
                <Smartphone className="h-3.5 w-3.5" />
                <span>手机预览</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onOpenInStudio(book.id)}
            title="在课程上架后台编辑"
            className="flex items-center gap-1.5 rounded-lg border border-[#d8a962]/25 bg-[#211b16] px-2.5 py-1.5 text-xs text-[#d8a962] transition-colors hover:bg-[#2c231c] whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>编排</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭课程阅读器"
            className="rounded-lg p-1.5 text-[#b4a899] transition-colors hover:bg-[#261f1a] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mode / Lesson Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#d8a962]/14 bg-[#120e0b] px-5 py-2.5 library-scroll">
        {hasNativeSkillTree && (
          <>
            <button
              type="button"
              onClick={() => setSkillTreeMode('native-107')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                skillTreeMode === 'native-107'
                  ? 'bg-[#b83b28] font-semibold text-[#fff5e8]'
                  : 'bg-[#211b17] text-[#cfc2b2] hover:bg-[#2a221d]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>107 集技能树全库</span>
            </button>
            <button
              type="button"
              onClick={() => setSkillTreeMode('yojo-modules')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                skillTreeMode === 'yojo-modules'
                  ? 'bg-[#d8a962] font-semibold text-[#18120d]'
                  : 'bg-[#211b17] text-[#cfc2b2] hover:bg-[#2a221d]'
              }`}
            >
              <span>YOJO 精编模块与 Part 2 试读</span>
            </button>
            <div className="mx-1 h-4 w-px shrink-0 bg-[#d8a962]/20" />
          </>
        )}

        {(!hasNativeSkillTree || skillTreeMode === 'yojo-modules') &&
          book.lessons.map((lesson, idx) => {
            const isActive = idx === activeLessonIndex;
            const isDone = completedLessonIds.has(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setActiveLessonIndex(idx)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#d8a962] font-semibold text-[#18120d]'
                    : 'bg-[#211b17] text-[#cfc2b2] hover:bg-[#2a221d]'
                }`}
              >
                {isDone && (
                  <Check
                    className={`h-3.5 w-3.5 ${isActive ? 'text-[#18120d]' : 'text-[#7ec49c]'}`}
                  />
                )}
                <span>第 {idx + 1} 节</span>
              </button>
            );
          })}
      </div>

      {/* Scrollable Adaptive Lesson Content */}
      <div className="library-scroll flex-1 overflow-y-auto px-5 py-4">
        <div
          className={
            previewMobile
              ? 'mx-auto w-[375px] max-w-full rounded-[24px] border-2 border-[#d8a962]/35 bg-[#120e0c] p-4 shadow-2xl'
              : 'w-full'
          }
        >
          {previewMobile && (
            <div className="mb-3 flex items-center justify-between border-b border-[#d8a962]/15 pb-2 text-[11px] font-mono text-[#b4a899]">
              <span>MOBILE QA · 375px</span>
              <span>
                {hasNativeSkillTree && skillTreeMode === 'native-107'
                  ? '107集技能树'
                  : LESSON_FORMAT_LABEL[format]}
              </span>
            </div>
          )}

          {/* NATIVE EMBEDDED 107-EPISODE SKILL TREE SYSTEM (Zero external pasted banner!) */}
          {hasNativeSkillTree && skillTreeMode === 'native-107' ? (
            <NativeSkillTreePlayer
              completedLessonIds={completedLessonIds}
              onToggleLessonComplete={onToggleLessonComplete}
              accessLabel={ACCESS_POLICY_LABEL[book.accessPolicy]}
            />
          ) : activeLesson ? (
            <div className="space-y-5">
              {/* Lesson Title & Auto-Detected Structure */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#b4a899]">
                  <span className="text-[#d8a962]">
                    {LESSON_FORMAT_LABEL[format]}
                  </span>
                  <span className="font-mono tabular-nums">
                    {activeLesson.duration} · 交付物：{activeLesson.deliverable}
                  </span>
                </div>
                <h3 className="mt-1.5 font-serif text-base font-semibold text-[#f8f3eb]">
                  {activeLesson.title}
                </h3>
              </div>

              {/* 1) VIDEO BLOCK — Only rendered when lesson.video exists */}
              {activeLesson.video && (
                <section className="overflow-hidden rounded-lg border border-[#d8a962]/22 bg-[#0e0b09]">
                  <div className="relative flex aspect-video flex-col justify-between bg-gradient-to-br from-[#241b15] via-[#15110e] to-[#0e0b09] p-4">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#c5b8a8]">
                      <span>
                        点播 CDN · 短期签名 ({activeLesson.video.cdnSignedTtlMin}m)
                      </span>
                      <span className="flex items-center gap-1 text-[#d8a962]">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {activeLesson.video.allowDownload ? '允许缓存' : '禁止下载'}
                      </span>
                    </div>

                    {activeLesson.video.watermarkEnabled && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
                      >
                        <div className="rotate-[-18deg] text-center font-mono text-xs tracking-widest text-[#f4ede2]/15">
                          <div>YojoAicademy · 防录屏动态水印</div>
                          <div className="mt-1">
                            UID-8842 · {ACCESS_POLICY_LABEL[book.accessPolicy]}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="relative z-10 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d8a962]/60 bg-[#b83b28]/90 text-[#fff5e8] transition-transform hover:scale-105 hover:bg-[#cc4530]"
                        aria-label={isPlaying ? '暂停播放' : '播放视频'}
                      >
                        {isPlaying ? (
                          <Pause className="h-5 w-5" />
                        ) : (
                          <Play className="h-5 w-5 translate-x-0.5" />
                        )}
                      </button>
                    </div>

                    <div className="relative z-10 space-y-1.5">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full bg-[#b83b28] transition-all duration-200"
                          style={{ width: `${videoProgress}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#c5b8a8]">
                        <span>资源 ID: {activeLesson.video.vodAssetId}</span>
                        <span>总时长 {activeLesson.video.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#d8a962]/12 bg-[#16120f] p-3.5">
                    <p className="text-xs leading-relaxed text-[#cfc2b2]">
                      {activeLesson.video.subtitleSummary}
                    </p>
                    {activeLesson.video.chapters.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {activeLesson.video.chapters.map((ch, cIdx) => (
                          <button
                            key={ch.time}
                            type="button"
                            onClick={() => {
                              setVideoProgress(
                                Math.round(
                                  ((cIdx + 0.3) / activeLesson.video!.chapters.length) *
                                    100,
                                ),
                              );
                              setIsPlaying(true);
                            }}
                            className="rounded-md border border-[#d8a962]/20 bg-[#201a16] px-2.5 py-1 text-left text-xs text-[#e5d8c6] transition-colors hover:border-[#d8a962]/50"
                          >
                            <span className="mr-1.5 font-mono text-[#d8a962] tabular-nums">
                              {ch.time}
                            </span>
                            <span>{ch.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* 2) HTML INTERACTIVE SANDBOX BLOCK */}
              {activeLesson.htmlPackage && (
                <section className="overflow-hidden rounded-lg border border-[#d8a962]/30 bg-[#13100e]">
                  <div className="flex items-center justify-between gap-2 border-b border-[#d8a962]/18 bg-[#1b1511] px-3.5 py-2 text-xs">
                    <div className="font-medium text-[#f5ece0]">
                      HTML 互动练习室 · {activeLesson.htmlPackage.entryTitle}
                    </div>
                    <div className="font-mono text-[11px] text-[#d8a962]">
                      {activeLesson.htmlPackage.packageVersion} · 隔离容器
                    </div>
                  </div>
                  <iframe
                    title={activeLesson.htmlPackage.entryTitle}
                    sandbox="allow-scripts"
                    srcDoc={activeLesson.htmlPackage.sandboxCode}
                    className="h-[340px] w-full border-0 bg-[#14110f]"
                  />
                  {sandboxSyncedLessonId === activeLesson.id && (
                    <div className="flex items-center gap-2 border-t border-[#6da38d]/25 bg-[#17241e] px-3.5 py-2 text-xs text-[#9bd4b6]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>已收到 HTML 沙盒回传信号，本节学习进度已自动同步至 3D 藏经阁。</span>
                    </div>
                  )}
                </section>
              )}

              {/* 3) ARTICLE / CHECKLIST BLOCK */}
              {activeLesson.articleMarkdown && (
                <section className="space-y-1.5 border-t border-[#d8a962]/12 pt-4">
                  <div className="text-xs font-medium text-[#d8a962]">
                    图文讲义与核心要点
                  </div>
                  <p className="text-sm leading-relaxed text-[#e5dacb]">
                    {activeLesson.articleMarkdown}
                  </p>
                </section>
              )}

              {/* 4) PROMPT CARDS */}
              {activeLesson.prompts && activeLesson.prompts.length > 0 && (
                <section className="space-y-2.5 border-t border-[#d8a962]/12 pt-4">
                  <div className="text-xs font-medium text-[#d8a962]">
                    配套 Prompt 指令
                  </div>
                  {activeLesson.prompts.map((p, idx) => (
                    <div
                      key={p.label}
                      className="rounded-lg border border-[#d8a962]/20 bg-[#1e1814] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#f4ede2]">
                          {p.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyPrompt(p.content, idx)}
                          className="flex items-center gap-1 text-xs text-[#d8a962] hover:text-[#ebd09c] whitespace-nowrap shrink-0"
                        >
                          {copiedPromptIdx === idx ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>已复制</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>复制指令</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="mt-2 font-mono text-xs leading-relaxed text-[#cfc2b2]">
                        {p.content}
                      </p>
                    </div>
                  ))}
                </section>
              )}

              {/* 5) FILES & TEMPLATES */}
              {activeLesson.files && activeLesson.files.length > 0 && (
                <section className="space-y-2 border-t border-[#d8a962]/12 pt-4">
                  <div className="text-xs font-medium text-[#d8a962]">
                    模板与附件资源
                  </div>
                  <div className="divide-y divide-[#d8a962]/10 rounded-lg border border-[#d8a962]/18 bg-[#1c1613]">
                    {activeLesson.files.map((file) => {
                      const blockedByTrial = book.accessPolicy === 'trial-card';
                      return (
                        <div
                          key={file.name}
                          className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <FileText className="h-4 w-4 shrink-0 text-[#d8a962]" />
                            <div className="min-w-0">
                              <div className="truncate font-medium text-[#f4ede2]">
                                {file.name}
                              </div>
                              <div className="text-[11px] text-[#a79b8c]">
                                {file.type} · {file.size}
                              </div>
                            </div>
                          </div>
                          {blockedByTrial ? (
                            <span className="flex items-center gap-1 text-[11px] text-[#b4a899] whitespace-nowrap shrink-0">
                              <Lock className="h-3 w-3" />
                              <span>体验卡仅在线看</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                const blob = new Blob(
                                  [`YOJO 资源文件：${file.name}\n所属课程：${book.title}`],
                                  { type: 'text/plain;charset=utf-8' },
                                );
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = file.name.endsWith('.txt')
                                  ? file.name
                                  : `${file.name}.txt`;
                                a.click();
                                URL.revokeObjectURL(url);
                              }}
                              className="flex items-center gap-1 text-[#d8a962] hover:text-[#edd096] whitespace-nowrap shrink-0"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>下载</span>
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 6) HOMEWORK SUBMISSION */}
              {activeLesson.homeworkPrompt && (
                <section className="space-y-2 border-t border-[#d8a962]/12 pt-4">
                  <div className="text-xs font-medium text-[#d8a962]">
                    课后作业与实操提交
                  </div>
                  <p className="text-xs leading-relaxed text-[#cfc2b2]">
                    {activeLesson.homeworkPrompt}
                  </p>
                  <textarea
                    value={homeworkDraft}
                    onChange={(e) => setHomeworkDraft(e.target.value)}
                    rows={3}
                    placeholder="填写你的练习链接、思考复盘或 Prompt 实测结果..."
                    className="w-full rounded-lg border border-[#d8a962]/20 bg-[#1f1915] px-3 py-2 text-xs text-[#f4ede2] placeholder-[#827668] focus:border-[#d8a962] focus:outline-none"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#8ab8a4]">
                      {homeworkSavedBanner ? '作业已记录并同步本节完成状态' : ''}
                    </span>
                    <button
                      type="button"
                      onClick={handleSubmitHomework}
                      className="flex items-center gap-1.5 rounded-lg bg-[#b83b28] px-3.5 py-1.5 text-xs font-semibold text-[#fff5e8] transition-colors hover:bg-[#cc4631] whitespace-nowrap shrink-0"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>提交作业</span>
                    </button>
                  </div>
                </section>
              )}

              {/* Book-level Architecture Notes */}
              <section className="space-y-2 border-t border-[#d8a962]/12 pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#b4a899]">
                    本卷架构规划笔记（本地自动保存）
                  </span>
                  <span className="text-[11px] text-[#8f8273]">
                    漏斗定位：{book.funnelRole}
                  </span>
                </div>
                <textarea
                  value={noteText}
                  onChange={(e) => onSaveNote(book.id, e.target.value)}
                  rows={2}
                  placeholder="记录你和小宙老师对这门课的迭代想法、引流钩子或定价调整..."
                  className="w-full rounded-lg border border-[#d8a962]/15 bg-[#1b1612] px-3 py-2 text-xs text-[#f4ede2] placeholder-[#786d60] focus:border-[#d8a962]/50 focus:outline-none"
                />
              </section>
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-[#b4a899]">
              该课程暂未编排课节，点击右上角「编排」立即添加。
            </p>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex items-center justify-between gap-3 border-t border-[#d8a962]/15 bg-[#120e0b] px-5 py-3">
        {!hasNativeSkillTree || skillTreeMode === 'yojo-modules' ? (
          activeLesson ? (
            <button
              type="button"
              onClick={() => onToggleLessonComplete(activeLesson.id)}
              className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                completedLessonIds.has(activeLesson.id)
                  ? 'border-[#6da38d]/45 bg-[#1a2b23] text-[#9ad4b5]'
                  : 'border-[#d8a962]/30 bg-[#221c18] text-[#f4ede2] hover:border-[#d8a962]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {completedLessonIds.has(activeLesson.id)
                  ? '本节已完成'
                  : '标记本节已学完'}
              </span>
            </button>
          ) : (
            <div />
          )
        ) : (
          <button
            type="button"
            onClick={() => setSkillTreeMode('yojo-modules')}
            className="text-xs text-[#d8a962] hover:text-[#edd096]"
          >
            查看 Part 2 试读与讲义 →
          </button>
        )}

        {book.nextStepId && (
          <button
            type="button"
            onClick={() => onJumpToBook(book.nextStepId!)}
            className="flex items-center gap-1.5 rounded-lg bg-[#b83b28] px-4 py-2 text-xs font-semibold text-[#fff5e8] transition-colors hover:bg-[#cc4631] whitespace-nowrap shrink-0"
          >
            <span>前往下一阶课程</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </aside>
  );
}
