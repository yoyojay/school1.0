import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ShieldAlert, X } from 'lucide-react';
import {
  ACCESS_POLICY_LABEL,
  ACCOUNT_MATRIX_RULES,
  BRAND_STRATEGY,
  FUNNEL_STEPS,
  LESSON_FORMAT_LABEL,
  LIBRARY_WINGS,
  PUBLISHING_WORKFLOW_STEPS,
  SERVER_ARCHITECTURE_LAYERS,
  TOUCHPOINT_MENU_SLOTS,
  detectLessonFormat,
  type AccessPolicy,
  type CourseBook,
  type LibraryWingId,
} from '../data/yojoLibrary';

interface ArchitectureBlueprintModalProps {
  books: CourseBook[];
  initialTab?: 'funnel' | 'server' | 'formats';
  onFocusWing: (wingId: LibraryWingId) => void;
  onFocusBook: (bookId: string) => void;
  onOpenStudio: () => void;
  onClose: () => void;
}

export function ArchitectureBlueprintModal({
  books,
  initialTab = 'funnel',
  onFocusWing,
  onFocusBook,
  onOpenStudio,
  onClose,
}: ArchitectureBlueprintModalProps) {
  const [tab, setTab] = useState<'funnel' | 'server' | 'formats'>(initialTab);
  const [simAccess, setSimAccess] = useState<AccessPolicy>('trial-card');

  const publishedBooks = books.filter((b) => b.publishStatus === 'published');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="YOJO 学习中心架构蓝图"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4 md:p-6"
    >
      <div className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#d4a359]/30 bg-[#171310] text-[#f4ede2] shadow-2xl">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d4a359]/18 px-6 py-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#f8f3eb]">
              YOJO 学习中心架构蓝图
            </h2>
            <p className="mt-0.5 text-xs text-[#b4a899]">
              3D 图书馆空间映射 · 应用与媒体分离服务器设计 · 四类课程自由组合规范
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-[#221c17] p-1">
              {(
                [
                  ['funnel', '漏斗与 3D 馆区'],
                  ['server', '分离式服务器架构'],
                  ['formats', '课节组合与上架流'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    tab === id
                      ? 'bg-[#d4a359] text-[#18120d]'
                      : 'text-[#cfc2b2] hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭蓝图"
              className="rounded-lg p-1.5 text-[#b4a899] hover:bg-[#261f1a] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="library-scroll flex-1 overflow-y-auto px-6 py-5">
          {tab === 'funnel' && (
            <div className="space-y-6">
              {/* 2026-12-29 Slogan & Positioning Banner */}
              <div className="rounded-lg border border-[#d4a359]/24 bg-[#1c1713] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#d4a359]">
                  <span>2026-12-29 定版定位 · {BRAND_STRATEGY.persona}</span>
                  <span className="font-mono">{BRAND_STRATEGY.domain}</span>
                </div>
                <p className="mt-1.5 font-serif text-base font-semibold text-[#f8f3eb]">
                  「{BRAND_STRATEGY.slogan}」
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2 border-t border-[#d4a359]/12 pt-2.5 text-xs text-[#b4a899] md:grid-cols-2">
                  <div>{BRAND_STRATEGY.complianceNote}</div>
                  <div>{BRAND_STRATEGY.ipComplianceNote}</div>
                </div>
              </div>

              {/* 4-Stage Funnel Ladder */}
              <div>
                <h3 className="font-serif text-base font-semibold text-[#f4ede2]">
                  01. 触点串联法闭环（Shan 骨架 + Brui 慢信任货架 · 点击直飞 3D 书架）
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-4">
                  {FUNNEL_STEPS.map((item) => (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => {
                        onFocusBook(item.bookId);
                        onClose();
                      }}
                      className="group flex flex-col justify-between rounded-lg border border-[#d4a359]/18 bg-[#1e1814] p-4 text-left transition-colors hover:border-[#d4a359]/60 hover:bg-[#241d18]"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs font-mono text-[#d4a359]">
                          <span>{item.step} · {item.stage}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                        </div>
                        <div className="mt-2 font-serif text-sm font-semibold text-[#f8f3eb]">
                          {item.title}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#b4a899]">
                          {item.summary}
                        </p>
                      </div>
                      <div className="mt-3 border-t border-[#d4a359]/12 pt-2.5 font-mono text-xs text-[#e3bf7f]">
                        {item.metric}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Four-Slot Unified Menu & A04/A01 Isolation */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-lg border border-[#d4a359]/18 bg-[#1b1612] p-4">
                  <h3 className="font-serif text-sm font-semibold text-[#f8f3eb]">
                    02. 黄金标准：四处露出同一张服务菜单（不靠帖子硬卖 59）
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {TOUCHPOINT_MENU_SLOTS.map((m) => (
                      <div
                        key={m.slot}
                        className="border-b border-[#d4a359]/10 pb-2.5 last:border-b-0 last:pb-0"
                      >
                        <div className="text-xs font-medium text-[#d4a359]">
                          {m.slot} · <span className="text-[#a79b8c]">{m.role}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#cfc2b2]">
                          {m.copy}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-[#d4a359]/18 bg-[#1b1612] p-4">
                  <h3 className="font-serif text-sm font-semibold text-[#f8f3eb]">
                    03. A04 与 A01 账号与货架严格分流边界
                  </h3>
                  <div className="mt-3 space-y-3">
                    {ACCOUNT_MATRIX_RULES.map((acc) => (
                      <div
                        key={acc.account}
                        className="rounded-md border border-[#d4a359]/14 bg-[#15110e] p-3 text-xs"
                      >
                        <div className="font-medium text-[#f4ede2]">
                          {acc.account}
                        </div>
                        <div className="mt-1 text-[#b4a899]">
                          人群：{acc.audience}
                        </div>
                        <div className="mt-1 text-[#cfc2b2]">
                          货架：{acc.shelf}
                        </div>
                        <div className="mt-1 text-[#d4a359]">
                          边界：{acc.boundary}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Wing-by-Wing 3D Book Map */}
              <div>
                <h3 className="font-serif text-base font-semibold text-[#f4ede2]">
                  04. 五大 3D 图书馆馆区与上架书目
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {LIBRARY_WINGS.filter((w) => w.id !== 'overview').map((wing) => {
                    const wingBooks = publishedBooks.filter(
                      (b) => b.wingId === wing.id,
                    );
                    return (
                      <div
                        key={wing.id}
                        className="rounded-lg border border-[#d4a359]/16 bg-[#1b1612] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-xs text-[#b4a899]">
                              {wing.funnelStage} · {wing.priceRange}
                            </div>
                            <div className="mt-0.5 font-serif text-base font-semibold text-[#f8f3eb]">
                              {wing.name}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onFocusWing(wing.id);
                              onClose();
                            }}
                            className="text-xs text-[#d4a359] hover:underline whitespace-nowrap shrink-0"
                          >
                            飞往此馆区
                          </button>
                        </div>

                        <div className="mt-3 divide-y divide-[#d4a359]/10">
                          {wingBooks.map((book) => (
                            <button
                              key={book.id}
                              type="button"
                              onClick={() => {
                                onFocusBook(book.id);
                                onClose();
                              }}
                              className="flex w-full items-center justify-between gap-3 py-2 text-left text-xs transition-colors hover:text-[#f8f3eb]"
                            >
                              <div className="min-w-0">
                                <span className="mr-2 font-mono text-[#d4a359]">
                                  {book.callNumber}
                                </span>
                                <span className="font-medium text-[#e8dfd2]">
                                  {book.title}
                                </span>
                              </div>
                              <span className="font-mono text-[#b4a899] whitespace-nowrap shrink-0">
                                {book.priceLabel}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'server' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-base font-semibold text-[#f4ede2]">
                  应用与媒体彻底分离 · 三层架构设计
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#b4a899]">
                  解决“部分课程无视频、视频高并发带宽压垮应用服务器、HTML 互动课需要安全隔离与版本回滚”三大核心工程问题。
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {SERVER_ARCHITECTURE_LAYERS.map((layer) => (
                    <div
                      key={layer.id}
                      className="rounded-lg border border-[#d4a359]/20 bg-[#1c1713] p-4"
                    >
                      <div className="font-serif text-sm font-semibold text-[#f8f3eb]">
                        {layer.layer}
                      </div>
                      <div className="mt-1 text-xs text-[#d4a359]">
                        {layer.role}
                      </div>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#cfc2b2]">
                        {layer.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8ab8a4]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Permission & Media Delivery Simulator */}
              <div className="rounded-lg border border-[#d4a359]/22 bg-[#1a1511] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-[#f8f3eb]">
                      权限与媒体分发规则实时推演（卡密 / 体验卡 / 付费）
                    </h4>
                    <p className="mt-0.5 text-xs text-[#b4a899]">
                      切换身份权限，查看应用服务器下发给播放器和 HTML 沙盒的实际策略：
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-[#241e19] p-1">
                    {(['free', 'trial-card', 'paid'] as AccessPolicy[]).map(
                      (policy) => (
                        <button
                          key={policy}
                          type="button"
                          onClick={() => setSimAccess(policy)}
                          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            simAccess === policy
                              ? 'bg-[#d4a359] text-[#18120d]'
                              : 'text-[#cfc2b2] hover:text-white'
                          }`}
                        >
                          {ACCESS_POLICY_LABEL[policy]}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
                  <div className="rounded-lg border border-[#d4a359]/12 bg-[#14100d] p-3">
                    <div className="text-[11px] text-[#9b8e7f]">点播视频地址</div>
                    <div className="mt-1 font-mono text-xs text-[#f4ede2]">
                      {simAccess === 'free'
                        ? 'CDN 公开缓存流'
                        : '15 分钟短期签名 URL'}
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#d4a359]/12 bg-[#14100d] p-3">
                    <div className="text-[11px] text-[#9b8e7f]">防下载与水印</div>
                    <div className="mt-1 font-mono text-xs text-[#f4ede2]">
                      {simAccess === 'free'
                        ? '标准防盗链'
                        : '禁止下载 + 动态账号水印'}
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#d4a359]/12 bg-[#14100d] p-3">
                    <div className="text-[11px] text-[#9b8e7f]">HTML 独立版本包</div>
                    <div className="mt-1 font-mono text-xs text-[#8ab8a4]">
                      iframe sandbox 隔离运行 + 回传进度
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#d4a359]/12 bg-[#14100d] p-3">
                    <div className="text-[11px] text-[#9b8e7f]">附件 / 模板文件</div>
                    <div className="mt-1 font-mono text-xs text-[#f4ede2]">
                      {simAccess === 'trial-card'
                        ? '仅在线阅览，禁止导出'
                        : '允许签名下载'}
                    </div>
                  </div>
                </div>

                {simAccess === 'trial-card' && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-[#e0b875]">
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                    <span>
                      体验卡模式已锁定：点播视频强制不可下载、强制渲染学员 UID 动态水印，源码附件仅支持在线预览。
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'formats' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-base font-semibold text-[#f4ede2]">
                  01. 每节课自由组合 6 类模块，自动适配 4 种学习形态
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {[
                    {
                      format: 'video-html' as const,
                      desc: '先看点播演示，再在同页独立 HTML 沙盒跟练并自动回传进度。',
                      sampleBookId: 'entry-69-skilltree',
                      sampleLabel: '查看示例：¥69 张滚滚式原创技能树',
                    },
                    {
                      format: 'html-only' as const,
                      desc: '无视频时不渲染空播放器，零延迟直接进入 HTML 互动讲义。',
                      sampleBookId: 'hall-ch2-midlife',
                      sampleLabel: '查看示例：第二章 · 中年职场人经验提取',
                    },
                    {
                      format: 'video-only' as const,
                      desc: '纯点播视频托管 CDN，配备章节锚点、字幕摘要与防录屏水印。',
                      sampleBookId: 'core-ch1-ai',
                      sampleLabel: '查看示例：第一章 · AI 概念基础框架',
                    },
                    {
                      format: 'doc-file' as const,
                      desc: '适合飞书手册、FL88 源码模板包与 Prompt 更新，后台秒级发版。',
                      sampleBookId: 'entry-fl88-node',
                      sampleLabel: '查看示例：FL88 点对点专题加课包',
                    },
                  ].map((item) => (
                    <div
                      key={item.format}
                      className="flex flex-col justify-between rounded-lg border border-[#d4a359]/18 bg-[#1c1713] p-4"
                    >
                      <div>
                        <div className="font-serif text-sm font-semibold text-[#f8f3eb]">
                          {LESSON_FORMAT_LABEL[item.format]}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#b4a899]">
                          {item.desc}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onFocusBook(item.sampleBookId);
                          onClose();
                        }}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#d4a359] hover:underline"
                      >
                        <span>{item.sampleLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-base font-semibold text-[#f4ede2]">
                    02. 后台化课程上架 7 步标准流程（无需改代码）
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenStudio();
                    }}
                    className="rounded-lg bg-[#d4a359] px-3.5 py-1.5 text-xs font-semibold text-[#18120d] hover:bg-[#e3b56c] whitespace-nowrap shrink-0"
                  >
                    打开课程上架后台实操
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {PUBLISHING_WORKFLOW_STEPS.map((s) => (
                    <div
                      key={s.step}
                      className="rounded-lg border border-[#d4a359]/15 bg-[#1b1612] p-3.5"
                    >
                      <div className="font-mono text-xs text-[#d4a359]">
                        {s.step} · {s.label}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#b4a899]">
                        {s.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick inventory summary of current lessons across books */}
              <div className="border-t border-[#d4a359]/12 pt-4 text-xs text-[#a79b8c]">
                当前书库已包含 {books.length} 卷课程（其中 {publishedBooks.length} 卷已在 3D 书架上架），覆盖全部 4 种课节组合形态（
                {(['video-html', 'html-only', 'video-only', 'doc-file'] as const)
                  .map((f) => {
                    const count = books.reduce(
                      (acc, b) =>
                        acc +
                        b.lessons.filter((l) => detectLessonFormat(l) === f).length,
                      0,
                    );
                    return `${LESSON_FORMAT_LABEL[f]} ${count} 节`;
                  })
                  .join(' · ')}
                ）。
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
