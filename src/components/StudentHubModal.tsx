import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  KeyRound,
  Send,
  X,
} from 'lucide-react';
import {
  ACCESS_POLICY_LABEL,
  type CourseBook,
} from '../data/yojoLibrary';
import {
  DIGITAL_EMPLOYEES_AND_WELFARE,
  INITIAL_QA_RECORDS,
  LEARNING_PATH_5_STEPS,
  SHELF_CATEGORY_LABEL,
  wingToShelfCategory,
  type HomeworkSubmissionItem,
  type RedeemCodeRecord,
  type ShelfCategory,
  type ShowcaseWork,
} from '../data/yojoEcosystem';

interface StudentHubModalProps {
  books: CourseBook[];
  initialTab?: 'courses' | 'redeem' | 'homework' | 'showcase' | 'qa';
  completedLessonIds: Set<string>;
  unlockedBookIds: Set<string>;
  redeemCodes: RedeemCodeRecord[];
  homeworkQueue: HomeworkSubmissionItem[];
  showcaseWorks: ShowcaseWork[];
  onRedeemCode: (code: string) => { ok: boolean; message: string };
  onSubmitHomework: (book: CourseBook, lessonId: string, lessonTitle: string, content: string) => void;
  onPublishShowcase: (work: Omit<ShowcaseWork, 'id' | 'createdAt' | 'reflowedToContent'>) => void;
  onFocusBook: (bookId: string) => void;
  onClose: () => void;
}

export function StudentHubModal({
  books,
  initialTab = 'courses',
  completedLessonIds,
  unlockedBookIds,
  redeemCodes,
  homeworkQueue,
  showcaseWorks,
  onRedeemCode,
  onSubmitHomework,
  onPublishShowcase,
  onFocusBook,
  onClose,
}: StudentHubModalProps) {
  const [tab, setTab] = useState<'courses' | 'redeem' | 'homework' | 'showcase' | 'qa'>(
    initialTab,
  );
  const [shelfFilter, setShelfFilter] = useState<'all' | ShelfCategory>('all');
  const [codeInput, setCodeInput] = useState('');
  const [redeemFeedback, setRedeemFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  // Homework quick submit form
  const publishedBooks = books.filter((b) => b.publishStatus === 'published');
  const [hwBookId, setHwBookId] = useState(publishedBooks[0]?.id ?? '');
  const [hwContent, setHwContent] = useState('');
  const [hwSubmittedTip, setHwSubmittedTip] = useState(false);

  // Showcase publish form
  const [workAuthor, setWorkAuthor] = useState('YOJO 学员');
  const [workRole, setWorkRole] = useState('AI 实战创作者');
  const [workTitle, setWorkTitle] = useState('');
  const [workSummary, setWorkSummary] = useState('');
  const [workOutcome, setWorkOutcome] = useState('');

  const filteredBooks = publishedBooks.filter((b) =>
    shelfFilter === 'all' ? true : wingToShelfCategory(b.wingId) === shelfFilter,
  );

  const handleRedeem = () => {
    const clean = codeInput.trim().toUpperCase();
    if (!clean) return;
    const res = onRedeemCode(clean);
    setRedeemFeedback(res);
    if (res.ok) setCodeInput('');
  };

  const handleHomeworkSubmit = () => {
    const book = publishedBooks.find((b) => b.id === hwBookId);
    if (!book || !hwContent.trim()) return;
    const targetLesson =
      book.lessons.find((l) => Boolean(l.homeworkPrompt)) ?? book.lessons[0];
    if (!targetLesson) return;
    onSubmitHomework(book, targetLesson.id, targetLesson.title, hwContent.trim());
    setHwContent('');
    setHwSubmittedTip(true);
    window.setTimeout(() => setHwSubmittedTip(false), 2400);
  };

  const handleAddShowcase = () => {
    if (!workTitle.trim() || !workSummary.trim()) return;
    onPublishShowcase({
      author: workAuthor.trim() || 'YOJO 学员',
      role: workRole.trim() || 'AI 创作者',
      title: workTitle.trim(),
      courseLabel: 'YojoAicademy 实战产出',
      linkedBookId: 'entry-69-skilltree',
      summary: workSummary.trim(),
      outcome: workOutcome.trim() || '已完成线上发布与同学互评',
    });
    setWorkTitle('');
    setWorkSummary('');
    setWorkOutcome('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="YojoAicademy 学员中心"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4 md:p-6"
    >
      <div className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#d4a359]/30 bg-[#171310] text-[#f4ede2] shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d4a359]/18 px-6 py-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#f8f3eb]">
              YojoAicademy 学员中心
            </h2>
            <p className="mt-0.5 text-xs text-[#b4a899]">
              承接小悠内容、福利文件与数字员工超市 · 卡密开通 · 作业与作品墙
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#221c17] p-1">
              {(
                [
                  ['courses', '我的课程与货架'],
                  ['redeem', '卡密开通'],
                  ['homework', '作业提交'],
                  ['showcase', '作品墙'],
                  ['qa', '直播/答疑记录'],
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
              aria-label="关闭学员中心"
              className="rounded-lg p-1.5 text-[#b4a899] hover:bg-[#261f1a] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="library-scroll flex-1 overflow-y-auto px-6 py-5">
          {tab === 'courses' && (
            <div className="space-y-6">
              {/* 5-Step Learning Path Bar */}
              <div>
                <h3 className="font-serif text-base font-semibold text-[#f8f3eb]">
                  学习路径：入门 → 跟练 → 做出作品 → 发布/交付 → 复盘进阶
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
                  {LEARNING_PATH_5_STEPS.map((st) => (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => {
                        onFocusBook(st.bookId);
                        onClose();
                      }}
                      className="group rounded-lg border border-[#d4a359]/18 bg-[#1e1814] p-3 text-left transition-colors hover:border-[#d4a359]/60"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#d4a359]">
                        <span>{st.step} · {st.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60 group-hover:opacity-100" />
                      </div>
                      <div className="mt-1.5 text-xs font-medium text-[#f4ede2]">
                        {st.title}
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-[#a5998a]">
                        {st.deliverable}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 4 Course Shelves Filter */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-serif text-base font-semibold text-[#f8f3eb]">
                    课程货架（我的课程与解锁状态）
                  </h3>
                  <div className="flex items-center gap-1 rounded-lg bg-[#221c17] p-1">
                    {(
                      [
                        ['all', '全部货架'],
                        ['free-trial', '免费体验课'],
                        ['topic-course', '专题课'],
                        ['bootcamp', '陪跑营'],
                        ['digital-employee', '数字员工与模板包'],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setShelfFilter(id)}
                        className={`rounded-md px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                          shelfFilter === id
                            ? 'bg-[#d4a359] font-medium text-[#18120d]'
                            : 'text-[#cfc2b2] hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {filteredBooks.map((book) => {
                    const isUnlocked =
                      book.accessPolicy === 'free' || unlockedBookIds.has(book.id);
                    const done = book.lessons.filter((l) =>
                      completedLessonIds.has(l.id),
                    ).length;
                    const shelfCat = wingToShelfCategory(book.wingId);
                    return (
                      <div
                        key={book.id}
                        className="flex flex-col justify-between rounded-lg border border-[#d4a359]/18 bg-[#1c1713] p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#b4a899]">
                            <span>
                              <span className="font-mono text-[#d4a359]">
                                {book.callNumber}
                              </span>{' '}
                              · {SHELF_CATEGORY_LABEL[shelfCat]}
                            </span>
                            <span
                              className={
                                isUnlocked ? 'text-[#8ab8a4]' : 'text-[#d4a359]'
                              }
                            >
                              {isUnlocked ? '已开通' : book.priceLabel}
                            </span>
                          </div>
                          <div className="mt-1.5 font-serif text-sm font-semibold text-[#f8f3eb]">
                            {book.title}
                          </div>
                          <p className="mt-1 text-xs text-[#a79b8c]">
                            {book.subtitle}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-[#d4a359]/12 pt-3 text-xs">
                          <span className="font-mono tabular-nums text-[#b4a899]">
                            进度 {done}/{book.lessons.length} 节 ·{' '}
                            {ACCESS_POLICY_LABEL[book.accessPolicy]}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              onFocusBook(book.id);
                              onClose();
                            }}
                            className="font-medium text-[#d4a359] hover:underline whitespace-nowrap shrink-0"
                          >
                            在 3D 书架翻阅
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* XiaoYou Welfare Files & Digital Employee Supermarket */}
              <div>
                <h3 className="font-serif text-base font-semibold text-[#f8f3eb]">
                  小悠福利文件 & 数字员工超市
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {DIGITAL_EMPLOYEES_AND_WELFARE.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 rounded-lg border border-[#d4a359]/15 bg-[#1b1612] p-3.5"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] text-[#d4a359]">
                          {item.category} · {item.priceLabel}
                        </div>
                        <div className="mt-1 text-sm font-semibold text-[#f4ede2]">
                          {item.name}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#a79b8c]">
                          {item.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onFocusBook(item.linkedBookId);
                          onClose();
                        }}
                        className="mt-1 text-xs text-[#d4a359] hover:underline whitespace-nowrap shrink-0"
                      >
                        前往领取
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'redeem' && (
            <div className="space-y-6">
              <div className="rounded-lg border border-[#d4a359]/24 bg-[#1c1713] p-5">
                <div className="flex items-center gap-2 font-serif text-base font-semibold text-[#f8f3eb]">
                  <KeyRound className="h-4 w-4 text-[#d4a359]" />
                  <span>卡密开通（支持体验卡 / 专题课 / 999 体系 / 数字员工包）</span>
                </div>
                <p className="mt-1 text-xs text-[#b4a899]">
                  输入你在小悠私域或运营后台领取的卡密，立即解锁对应 3D 馆区课程权限；体验卡将自动启用防下载与动态水印规则。
                </p>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleRedeem()}
                    placeholder="输入卡密，例如 YOJO-FREE-3、YOJO-69-TREE 或 YOJO-999-ALL"
                    className="flex-1 rounded-lg border border-[#d4a359]/25 bg-[#14100d] px-3.5 py-2.5 font-mono text-sm text-[#f4ede2] placeholder-[#786d60] focus:border-[#d4a359] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleRedeem}
                    className="rounded-lg bg-[#d4a359] px-5 py-2.5 text-xs font-semibold text-[#18120d] hover:bg-[#e3b56c] whitespace-nowrap shrink-0"
                  >
                    立即核销开通
                  </button>
                </div>

                {redeemFeedback && (
                  <p
                    className={`mt-3 text-xs ${
                      redeemFeedback.ok ? 'text-[#8ab8a4]' : 'text-[#e08b7d]'
                    }`}
                  >
                    {redeemFeedback.message}
                  </p>
                )}
              </div>

              <div>
                <h3 className="font-serif text-sm font-semibold text-[#f4ede2]">
                  当前可用测试卡密（点击填入直接验证，与「运营后台 → 卡密发放」实时联动）
                </h3>
                <div className="mt-3 divide-y divide-[#d4a359]/12 rounded-lg border border-[#d4a359]/18 bg-[#1b1612]">
                  {redeemCodes.map((rc) => (
                    <div
                      key={rc.code}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs"
                    >
                      <div>
                        <div className="font-mono font-medium text-[#d4a359]">
                          {rc.code}
                        </div>
                        <div className="mt-0.5 text-[#e5dacb]">
                          {rc.label} · {rc.expiresNote}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={
                            rc.status === 'active'
                              ? 'text-[#8ab8a4]'
                              : 'text-[#8e8275]'
                          }
                        >
                          {rc.status === 'active'
                            ? '可核销'
                            : rc.status === 'redeemed'
                              ? `已核销 (${rc.redeemedBy ?? '学员'})`
                              : '已作废'}
                        </span>
                        {rc.status === 'active' && (
                          <button
                            type="button"
                            onClick={() => setCodeInput(rc.code)}
                            className="text-[#d4a359] hover:underline whitespace-nowrap shrink-0"
                          >
                            填入测试
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'homework' && (
            <div className="space-y-6">
              <div className="rounded-lg border border-[#d4a359]/22 bg-[#1c1713] p-5">
                <h3 className="font-serif text-base font-semibold text-[#f8f3eb]">
                  提交新作业（提交后同步进入「运营后台 → 作业审核」）
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                  <select
                    value={hwBookId}
                    onChange={(e) => setHwBookId(e.target.value)}
                    className="rounded-lg border border-[#d4a359]/22 bg-[#14100d] px-3 py-2 text-xs text-[#f4ede2] focus:border-[#d4a359] focus:outline-none"
                  >
                    {publishedBooks.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.callNumber} · {b.title}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={hwContent}
                    onChange={(e) => setHwContent(e.target.value)}
                    placeholder="填写你的 HTML 作品链接、复盘摘要或实操成果..."
                    className="rounded-lg border border-[#d4a359]/22 bg-[#14100d] px-3 py-2 text-xs text-[#f4ede2] placeholder-[#786d60] focus:border-[#d4a359] focus:outline-none md:col-span-2"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-[#8ab8a4]">
                    {hwSubmittedTip ? '作业已提交至审核队列！可前往运营后台体验导师点评。' : ''}
                  </span>
                  <button
                    type="button"
                    onClick={handleHomeworkSubmit}
                    className="flex items-center gap-1.5 rounded-lg bg-[#d4a359] px-4 py-2 text-xs font-semibold text-[#18120d] hover:bg-[#e3b56c] whitespace-nowrap shrink-0"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>提交作业</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-sm font-semibold text-[#f4ede2]">
                  我的与班级作业提交记录
                </h3>
                {homeworkQueue.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-[#d4a359]/16 bg-[#1b1612] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#f4ede2]">
                        {item.studentName} · {item.bookTitle}
                      </span>
                      <span className="font-mono text-[#d4a359]">
                        {item.reviewStatus === 'featured'
                          ? '已入选作品墙'
                          : item.reviewStatus === 'approved'
                            ? '审核通过'
                            : '待导师审核'}{' '}
                        · {item.submittedAt}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#cfc2b2]">
                      {item.content}
                    </p>
                    {item.mentorFeedback && (
                      <div className="mt-2.5 border-t border-[#d4a359]/12 pt-2 text-xs text-[#8ab8a4]">
                        {item.mentorFeedback}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'showcase' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {showcaseWorks.map((work) => (
                  <div
                    key={work.id}
                    className="flex flex-col justify-between rounded-lg border border-[#d4a359]/20 bg-[#1c1713] p-4"
                  >
                    <div>
                      <div className="text-[11px] text-[#d4a359]">
                        {work.courseLabel}
                      </div>
                      <h4 className="mt-1.5 font-serif text-sm font-semibold text-[#f8f3eb]">
                        {work.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#b4a899]">
                        {work.summary}
                      </p>
                    </div>
                    <div className="mt-4 space-y-2 border-t border-[#d4a359]/12 pt-3 text-xs">
                      <div className="flex items-center gap-1.5 text-[#8ab8a4]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span>{work.outcome}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-[#9b8e7f]">
                        <span>
                          {work.author} · {work.role}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onFocusBook(work.linkedBookId);
                            onClose();
                          }}
                          className="text-[#d4a359] hover:underline"
                        >
                          看同款课程
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Publish new student work to wall */}
              <div className="rounded-lg border border-[#d4a359]/18 bg-[#1b1612] p-4">
                <h3 className="font-serif text-sm font-semibold text-[#f4ede2]">
                  发布你的作品到作品墙（优质作品可被运营后台一键回流至前端内容）
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3">
                  <input
                    value={workAuthor}
                    onChange={(e) => setWorkAuthor(e.target.value)}
                    placeholder="你的名字"
                    className="rounded-lg border border-[#d4a359]/18 bg-[#14100d] px-3 py-2 text-xs text-[#f4ede2]"
                  />
                  <input
                    value={workRole}
                    onChange={(e) => setWorkRole(e.target.value)}
                    placeholder="职业 / 方向"
                    className="rounded-lg border border-[#d4a359]/18 bg-[#14100d] px-3 py-2 text-xs text-[#f4ede2]"
                  />
                  <input
                    value={workTitle}
                    onChange={(e) => setWorkTitle(e.target.value)}
                    placeholder="作品名称（如：个人 AI 报价工具）"
                    className="rounded-lg border border-[#d4a359]/18 bg-[#14100d] px-3 py-2 text-xs text-[#f4ede2]"
                  />
                  <input
                    value={workSummary}
                    onChange={(e) => setWorkSummary(e.target.value)}
                    placeholder="一句话介绍你做了什么、用了哪节课的方法"
                    className="rounded-lg border border-[#d4a359]/18 bg-[#14100d] px-3 py-2 text-xs text-[#f4ede2] md:col-span-2"
                  />
                  <input
                    value={workOutcome}
                    onChange={(e) => setWorkOutcome(e.target.value)}
                    placeholder="交付成果（如：已上线 / 接到首单）"
                    className="rounded-lg border border-[#d4a359]/18 bg-[#14100d] px-3 py-2 text-xs text-[#f4ede2]"
                  />
                </div>
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleAddShowcase}
                    className="rounded-lg bg-[#d4a359] px-4 py-2 text-xs font-semibold text-[#18120d] hover:bg-[#e3b56c]"
                  >
                    发布到作品墙
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'qa' && (
            <div className="space-y-4">
              {INITIAL_QA_RECORDS.map((qa) => (
                <div
                  key={qa.id}
                  className="rounded-lg border border-[#d4a359]/18 bg-[#1c1713] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#b4a899]">
                    <span className="font-mono text-[#d4a359]">
                      {qa.date} · {qa.host} · {qa.duration}
                    </span>
                    <span>{qa.tags}</span>
                  </div>
                  <h4 className="mt-1.5 font-serif text-base font-semibold text-[#f8f3eb]">
                    {qa.topic}
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#cfc2b2]">
                    {qa.takeaways.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                  <div className="mt-3 border-t border-[#d4a359]/12 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        onFocusBook(qa.linkedBookId);
                        onClose();
                      }}
                      className="text-xs font-medium text-[#d4a359] hover:underline"
                    >
                      前往关联课程书架深入学习
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
