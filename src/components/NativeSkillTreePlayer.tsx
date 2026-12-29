import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileCode2,
  FileText,
  ListVideo,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  PRELOADED_SCRIPTS,
  SKILL_TREE_ALL_EPISODES,
  SKILL_TREE_STAGES,
  type SkillTreeEpisode,
} from '../data/skillTreeCatalog';

interface NativeSkillTreePlayerProps {
  completedLessonIds: Set<string>;
  onToggleLessonComplete: (lessonId: string, forceComplete?: boolean) => void;
  accessLabel: string;
}

const scriptCache = new Map<string, string>(Object.entries(PRELOADED_SCRIPTS));
const practiceCache = new Map<string, string>();

export function NativeSkillTreePlayer({
  completedLessonIds,
  onToggleLessonComplete,
  accessLabel,
}: NativeSkillTreePlayerProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(1);
  const [activeEpisodeNum, setActiveEpisodeNum] = useState('01');
  const [searchQuery, setSearchQuery] = useState('');
  const [contentTab, setContentTab] = useState<'script' | 'practice' | 'catalog'>('script');
  const [scriptText, setScriptText] = useState<string>(PRELOADED_SCRIPTS['01'] ?? '');
  const [scriptLoading, setScriptLoading] = useState(false);
  const [practiceText, setPracticeText] = useState<string>('');
  const [practiceHtml, setPracticeHtml] = useState<string | null>(null);
  const [practiceLoading, setPracticeLoading] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  const activeEpisode: SkillTreeEpisode = useMemo(() => {
    return (
      SKILL_TREE_ALL_EPISODES.find((e) => e.num === activeEpisodeNum) ??
      SKILL_TREE_ALL_EPISODES[0]
    );
  }, [activeEpisodeNum]);

  const activeEpisodeIndex = useMemo(
    () => SKILL_TREE_ALL_EPISODES.findIndex((e) => e.num === activeEpisode.num),
    [activeEpisode.num],
  );

  const completedTotal = useMemo(
    () =>
      SKILL_TREE_ALL_EPISODES.filter((e) =>
        completedLessonIds.has(`skilltree-${e.num}`),
      ).length,
    [completedLessonIds],
  );

  const filteredEpisodes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return SKILL_TREE_ALL_EPISODES.filter(
        (ep) =>
          ep.num.includes(q) ||
          ep.title.toLowerCase().includes(q) ||
          ep.stageTitle.toLowerCase().includes(q),
      );
    }
    const stage =
      SKILL_TREE_STAGES.find((s) => s.index === activeStageIdx) ??
      SKILL_TREE_STAGES[0];
    return stage.episodes;
  }, [activeStageIdx, searchQuery]);

  // Fetch & cache real episode script natively into YOJO's own UI
  useEffect(() => {
    let cancelled = false;
    const cached = scriptCache.get(activeEpisode.num);
    if (cached) {
      setScriptText(cached);
      setScriptLoading(false);
      return;
    }
    setScriptLoading(true);
    fetch(activeEpisode.scriptUrl)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('fetch failed'))))
      .then((text) => {
        const clean = text.trim();
        scriptCache.set(activeEpisode.num, clean);
        if (!cancelled) {
          setScriptText(clean);
          setScriptLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setScriptText(
            `第 ${activeEpisode.num} 集《${activeEpisode.title}》讲稿加载中，请检查网络连接或直接观看上方课程视频。`,
          );
          setScriptLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeEpisode]);

  // Fetch & cache real practice card or HTML lab natively when episode changes
  useEffect(() => {
    let cancelled = false;
    const firstPractice = activeEpisode.practiceFiles[0];
    if (!firstPractice) {
      setPracticeText('');
      setPracticeHtml(null);
      setPracticeLoading(false);
      return;
    }
    const cacheKey = `${activeEpisode.num}:${firstPractice.url}`;
    const cached = practiceCache.get(cacheKey);
    if (cached) {
      if (firstPractice.isHtml) {
        setPracticeHtml(cached);
        setPracticeText('');
      } else {
        setPracticeText(cached);
        setPracticeHtml(null);
      }
      setPracticeLoading(false);
      return;
    }
    setPracticeLoading(true);
    fetch(firstPractice.url)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('fetch failed'))))
      .then((text) => {
        practiceCache.set(cacheKey, text);
        if (!cancelled) {
          if (firstPractice.isHtml) {
            setPracticeHtml(text);
            setPracticeText('');
          } else {
            setPracticeText(text.trim());
            setPracticeHtml(null);
          }
          setPracticeLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPracticeText('练习卡加载失败，请稍后重试。');
          setPracticeHtml(null);
          setPracticeLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeEpisode]);

  const selectEpisode = (ep: SkillTreeEpisode) => {
    setActiveEpisodeNum(ep.num);
    setActiveStageIdx(ep.stageIndex);
  };

  const epCompletionId = `skilltree-${activeEpisode.num}`;
  const isEpDone = completedLessonIds.has(epCompletionId);

  const handleCopyScript = () => {
    navigator.clipboard?.writeText(scriptText).catch(() => {});
    setCopiedScript(true);
    window.setTimeout(() => setCopiedScript(false), 1600);
  };

  return (
    <div className="space-y-4">
      {/* 1. NATIVE STAGE NAVIGATION BAR (9 Stages · 107 Episodes) */}
      <div className="rounded-lg border border-[#d8a962]/20 bg-[#14100d] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 text-xs">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 items-center rounded bg-[#b83b28] px-1.5 font-mono text-[11px] font-semibold text-[#fff5e8]">
              69
            </span>
            <span className="font-serif font-semibold text-[#f8f1e5]">
              AI 技能树全阶课程体系 · 9 阶段 107 集原生课程
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#d8a962] tabular-nums">
            已学 {completedTotal} / {SKILL_TREE_ALL_EPISODES.length} 集
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 library-scroll">
          {SKILL_TREE_STAGES.map((stage) => {
            const isActive = !searchQuery.trim() && stage.index === activeStageIdx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveStageIdx(stage.index);
                  if (stage.episodes[0]) {
                    setActiveEpisodeNum(stage.episodes[0].num);
                  }
                }}
                className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#b83b28] bg-[#b83b28] font-medium text-[#fff5e8]'
                    : 'border-[#d8a962]/18 bg-[#1d1713] text-[#d1c4b4] hover:border-[#d8a962]/45 hover:text-[#f8f1e5]'
                }`}
              >
                <span className="font-mono text-[10px] opacity-80">
                  0{stage.index}
                </span>
                <span>{stage.title}</span>
                <span className="font-mono text-[10px] opacity-70">
                  {stage.episodes.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. NATIVE YOJO VIDEO CINEMA PLAYER */}
      <section className="overflow-hidden rounded-lg border border-[#d8a962]/25 bg-[#0c0907]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d8a962]/15 bg-[#16110e] px-3.5 py-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="rounded bg-[#261c16] px-1.5 py-0.5 font-mono text-[11px] text-[#d8a962]">
              EP.{activeEpisode.num}
            </span>
            <span className="truncate font-serif font-semibold text-[#f8f1e5]">
              {activeEpisode.title}
            </span>
          </div>
          <span className="flex items-center gap-1 font-mono text-[11px] text-[#b4a899] whitespace-nowrap shrink-0">
            <ShieldCheck className="h-3.5 w-3.5 text-[#d8a962]" />
            <span>{accessLabel}</span>
          </span>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <video
            key={activeEpisode.videoUrl}
            src={activeEpisode.videoUrl}
            controls
            controlsList="nodownload"
            playsInline
            preload="metadata"
            onEnded={() => onToggleLessonComplete(epCompletionId, true)}
            className="h-full w-full bg-black object-contain"
          />
          {/* Subtle anti-leak YOJO watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 select-none rounded bg-black/40 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#f4ede2]/45"
          >
            YojoAicademy · UID-8842
          </div>
        </div>

        {/* Episode Prev / Mark Done / Next Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#d8a962]/15 bg-[#15100d] px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={activeEpisodeIndex <= 0}
              onClick={() => {
                const prev = SKILL_TREE_ALL_EPISODES[activeEpisodeIndex - 1];
                if (prev) selectEpisode(prev);
              }}
              className="flex items-center gap-1 rounded-md border border-[#d8a962]/20 bg-[#1f1915] px-2.5 py-1.5 text-[#d8cbb9] transition-colors hover:border-[#d8a962]/50 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>上一集</span>
            </button>
            <button
              type="button"
              disabled={activeEpisodeIndex >= SKILL_TREE_ALL_EPISODES.length - 1}
              onClick={() => {
                const next = SKILL_TREE_ALL_EPISODES[activeEpisodeIndex + 1];
                if (next) selectEpisode(next);
              }}
              className="flex items-center gap-1 rounded-md border border-[#d8a962]/20 bg-[#1f1915] px-2.5 py-1.5 text-[#d8cbb9] transition-colors hover:border-[#d8a962]/50 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <span>下一集</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onToggleLessonComplete(epCompletionId)}
            className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 ${
              isEpDone
                ? 'border-[#6da38d]/45 bg-[#192820] text-[#97d3b3]'
                : 'border-[#d8a962]/30 bg-[#231b16] text-[#f5ece0] hover:border-[#d8a962]'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{isEpDone ? '本集已学完' : '标记本集已学完'}</span>
          </button>
        </div>
      </section>

      {/* 3. NATIVE TABS: 逐字讲稿 / 随堂练习卡 / 本阶段与全107集目录 */}
      <div className="rounded-lg border border-[#d8a962]/20 bg-[#15110e] overflow-hidden">
        <div className="flex items-center justify-between gap-2 border-b border-[#d8a962]/14 bg-[#120e0b] px-3 py-2">
          <div className="flex items-center gap-1">
            {[
              { id: 'script' as const, label: '逐字讲稿', icon: BookOpen },
              {
                id: 'practice' as const,
                label:
                  activeEpisode.practiceFiles.length > 0
                    ? `练习卡 (${activeEpisode.practiceFiles.length})`
                    : '课后思考',
                icon: FileCode2,
              },
              {
                id: 'catalog' as const,
                label: `选集目录 (${filteredEpisodes.length})`,
                icon: ListVideo,
              },
            ].map((t) => {
              const Icon = t.icon;
              const active = contentTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setContentTab(t.id)}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#d8a962] font-semibold text-[#17110c]'
                      : 'text-[#c9bcaa] hover:bg-[#1f1915] hover:text-[#f8f1e5]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {contentTab === 'script' && scriptText && (
            <button
              type="button"
              onClick={handleCopyScript}
              className="flex items-center gap-1 text-xs text-[#d8a962] hover:text-[#eed099] whitespace-nowrap shrink-0"
            >
              {copiedScript ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>已复制</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>复制讲稿</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* TAB A: SCRIPT READER */}
        {contentTab === 'script' && (
          <div className="max-h-[260px] overflow-y-auto p-4 library-scroll">
            {scriptLoading ? (
              <p className="text-xs text-[#a89b8c]">正在同步本集讲稿正文...</p>
            ) : (
              <div className="whitespace-pre-wrap text-[13px] leading-7 text-[#e5dacb]">
                {scriptText}
              </div>
            )}
          </div>
        )}

        {/* TAB B: PRACTICE CARD / INTERACTIVE LAB */}
        {contentTab === 'practice' && (
          <div className="p-4">
            {practiceLoading ? (
              <p className="text-xs text-[#a89b8c]">正在载入本集随堂练习卡...</p>
            ) : practiceHtml ? (
              <iframe
                title={`第 ${activeEpisode.num} 集互动实验`}
                sandbox="allow-scripts"
                srcDoc={practiceHtml}
                className="h-[340px] w-full rounded-md border border-[#d8a962]/20 bg-white"
              />
            ) : practiceText ? (
              <div className="max-h-[260px] overflow-y-auto whitespace-pre-wrap rounded-md border border-[#d8a962]/15 bg-[#1b1511] p-3.5 font-mono text-xs leading-6 text-[#e4d8c8] library-scroll">
                {practiceText}
              </div>
            ) : (
              <div className="space-y-2 rounded-md border border-[#d8a962]/15 bg-[#1b1511] p-4 text-xs leading-relaxed text-[#d6c9b8]">
                <div className="flex items-center gap-1.5 font-medium text-[#d8a962]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>YOJO 职场人实操自检（第 {activeEpisode.num} 集）</span>
                </div>
                <p>
                  结合你当前的工作场景，用 3 句话写下：本集《{activeEpisode.title}》能帮你省掉哪一类重复动作？完成后点击上方「标记本集已学完」点亮进度。
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB C: SEARCHABLE 107-EPISODE DIRECTORY */}
        {contentTab === 'catalog' && (
          <div className="p-3 space-y-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#9c8e7e]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索全部 107 集关键词（如：提示词、表格、知识库、智能体、Skill...）"
                className="w-full rounded-md border border-[#d8a962]/22 bg-[#1c1612] py-2 pr-3 pl-8 text-xs text-[#f6eee2] placeholder-[#827567] focus:border-[#d8a962] focus:outline-none"
              />
            </div>

            <div className="max-h-[260px] divide-y divide-[#d8a962]/10 overflow-y-auto rounded-md border border-[#d8a962]/15 bg-[#191410] library-scroll">
              {filteredEpisodes.map((ep) => {
                const isCurrent = ep.num === activeEpisode.num;
                const done = completedLessonIds.has(`skilltree-${ep.num}`);
                return (
                  <button
                    key={ep.num}
                    type="button"
                    onClick={() => {
                      selectEpisode(ep);
                      setContentTab('script');
                    }}
                    className={`flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-xs transition-colors ${
                      isCurrent
                        ? 'bg-[#2a1d17] text-[#f8f1e5]'
                        : 'text-[#d1c4b4] hover:bg-[#221b16]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`font-mono text-[11px] shrink-0 ${
                          isCurrent ? 'font-semibold text-[#e6624c]' : 'text-[#d8a962]'
                        }`}
                      >
                        {ep.num}
                      </span>
                      <span className="truncate">{ep.title}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {ep.practiceFiles.length > 0 && (
                        <span className="rounded bg-[#261e18] px-1.5 py-0.5 text-[10px] text-[#c7b8a6]">
                          练习卡
                        </span>
                      )}
                      {done && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#7ec49c]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Discreet 1-line MIT license compliance footer — completely native, zero external link banners */}
      <div className="flex items-center justify-between text-[11px] text-[#837668] px-1">
        <span>YojoAicademy ¥69 入门切片 · 原生内嵌 107 集技能树</span>
        <span>MIT License 开源课程底座整合</span>
      </div>
    </div>
  );
}
