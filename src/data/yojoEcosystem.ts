import type { AccessPolicy, LibraryWingId } from './yojoLibrary';

export type ShelfCategory =
  | 'free-trial'
  | 'topic-course'
  | 'bootcamp'
  | 'digital-employee';

export const SHELF_CATEGORY_LABEL: Record<ShelfCategory, string> = {
  'free-trial': '免费体验课',
  'topic-course': '专题课（69 / 999）',
  bootcamp: '陪跑营 & A01 专柜',
  'digital-employee': '双蒸馏系统与模板包',
};

export function wingToShelfCategory(
  wingId: Exclude<LibraryWingId, 'overview'>,
): ShelfCategory {
  switch (wingId) {
    case 'atrium-free':
      return 'free-trial';
    case 'wing-entry-69':
    case 'hall-core-999':
      return 'topic-course';
    case 'vault-flagship':
      return 'bootcamp';
    case 'gallery-system':
      return 'digital-employee';
  }
}

export interface LearningPathStage {
  step: string;
  label: string;
  title: string;
  wingId: LibraryWingId;
  bookId: string;
  deliverable: string;
  shelfCategory: ShelfCategory;
}

export const LEARNING_PATH_5_STEPS: LearningPathStage[] = [
  {
    step: '01',
    label: '入门',
    title: 'CTA「AI学习」进微信免费群 → 领职场人版飞书 + 3 节免费课',
    wingId: 'atrium-free',
    bookId: 'free-3-lessons',
    deliverable: '拿齐职场人福利飞书，跑完 Part 1×2 + Part 2×1 试听',
    shelfCategory: 'free-trial',
  },
  {
    step: '02',
    label: '跟练',
    title: '¥69 张滚滚式原创技能树 + FL88 点对点加课',
    wingId: 'wing-entry-69',
    bookId: 'entry-69-skilltree',
    deliverable: '完成 8 阶段框架扫盲，并在 HTML 练习室跑通首张定位卡',
    shelfCategory: 'topic-course',
  },
  {
    step: '03',
    label: '做出作品',
    title: '¥59 经验诊断 / ¥199×1H 一对一 → ¥999 四章核心体系',
    wingId: 'hall-core-999',
    bookId: 'hall-ch2-midlife',
    deliverable: '提取多年老本行经验，产出可演示的 AI 工具或视觉作品',
    shelfCategory: 'topic-course',
  },
  {
    step: '04',
    label: '发布 / 交付',
    title: '第四章 OPC 闭环 + ¥3288 经验蒸馏陪跑营',
    wingId: 'vault-flagship',
    bookId: 'vault-3288-cohort',
    deliverable: '作品登上作品墙，完成真实内容资产发布与商业首单交付',
    shelfCategory: 'bootcamp',
  },
  {
    step: '05',
    label: '复盘进阶',
    title: '第一套 蒸馏工作（个人 AI 工作库）+ 第二套 蒸馏表达（Q 计划 2.0）',
    wingId: 'gallery-system',
    bookId: 'sys-distillation',
    deliverable: '经验沉淀为可调用 Skill，用零碎时间持续放大个体内容价值',
    shelfCategory: 'digital-employee',
  },
];

export interface DigitalEmployeeItem {
  id: string;
  name: string;
  category: '福利文件' | '数字员工' | 'HTML 模板包' | 'A01 设计师福利';
  access: AccessPolicy;
  priceLabel: string;
  summary: string;
  linkedBookId: string;
}

export const DIGITAL_EMPLOYEES_AND_WELFARE: DigitalEmployeeItem[] = [
  {
    id: 'de-workplace-feishu',
    name: '普通人 / 职场人版 AI 学习免费飞书手册',
    category: '福利文件',
    access: 'free',
    priceLabel: '微信免费群领',
    summary: '专给 A04 中年上班族与自由职业者（与设计师版分开），含持续更新的指令大全与四处同款菜单。',
    linkedBookId: 'free-funnel-cta',
  },
  {
    id: 'de-designer-welfare',
    name: 'A01 设计师专属福利包（99 mini / 399 / 599 导览）',
    category: 'A01 设计师福利',
    access: 'free',
    priceLabel: '设计师访客加赠',
    summary: '建筑与视觉设计师专享资料，严格与 A04 传统职业者福利包分流，自动回复一键同步发送。',
    linkedBookId: 'vault-a01-shelf',
  },
  {
    id: 'de-distiller',
    name: '数字员工 · 蒸馏工作助手（经验转 Skill 原型）',
    category: '数字员工',
    access: 'paid',
    priceLabel: '系统一 · 产品化中',
    summary: '将传统职业者多年复盘与判断标准蒸馏为可调用 AI Skill（第一套个人 AI 工作库核心引擎）。',
    linkedBookId: 'sys-distillation',
  },
  {
    id: 'de-qplan-writer',
    name: '数字员工 · Q 计划 2.0 合规内容生产线',
    category: 'HTML 模板包',
    access: 'paid',
    priceLabel: 'Q 计划 2.0',
    summary: '自动规避小红书敏感词，将作品墙实操案例改写为「经验蒸馏 / 第二曲线」图文资讯与概念切片。',
    linkedBookId: 'sys-project-q',
  },
];

export interface RedeemCodeRecord {
  code: string;
  label: string;
  policy: AccessPolicy;
  unlockBookIds: string[];
  status: 'active' | 'redeemed' | 'revoked';
  redeemedBy?: string;
  createdAt: string;
  expiresNote: string;
}

export const INITIAL_REDEEM_CODES: RedeemCodeRecord[] = [
  {
    code: 'YOJO-FREE-3',
    label: '微信群专享 · 三节免费试听卡（防下载 + 水印）',
    policy: 'trial-card',
    unlockBookIds: ['free-funnel-cta', 'free-3-lessons'],
    status: 'active',
    createdAt: '2026-12-29',
    expiresNote: '进微信免费群领 · 仅在线观看带水印',
  },
  {
    code: 'YOJO-69-TREE',
    label: '¥69 入门课：张滚滚式技能树 + FL88 节点',
    policy: 'paid',
    unlockBookIds: ['entry-69-skilltree', 'entry-fl88-node'],
    status: 'active',
    createdAt: '2026-12-29',
    expiresNote: '永久有效 · 含 Part 1 持续更新 + Part 2 试读',
  },
  {
    code: 'YOJO-59-DIAG',
    label: '¥59 中年职场人经验蒸馏诊断通行码',
    policy: 'paid',
    unlockBookIds: ['entry-59-diagnosis', 'entry-199-1h'],
    status: 'active',
    createdAt: '2026-12-29',
    expiresNote: '含课前诊断表与导师 1v1 路径建议',
  },
  {
    code: 'YOJO-999-ALL',
    label: '¥999 四章核心体系全包卡密（含不单卖第4章 OPC）',
    policy: 'paid',
    unlockBookIds: [
      'entry-69-skilltree',
      'core-ch1-ai',
      'hall-ch2-midlife',
      'core-ch3-design',
      'core-ch4-opc',
    ],
    status: 'active',
    createdAt: '2026-12-29',
    expiresNote: '永久有效 · 含 2027 四章全部持续更新',
  },
  {
    code: 'YOJO-A01-PRO',
    label: 'A01 设计师独立货架通票（99 / 399 / 599 + 第3章）',
    policy: 'paid',
    unlockBookIds: ['vault-a01-shelf', 'core-ch3-design'],
    status: 'redeemed',
    redeemedBy: '苏晚（A01 建筑/视觉设计师）',
    createdAt: '2026-12-28',
    expiresNote: '已核销',
  },
];

export interface ShowcaseWork {
  id: string;
  author: string;
  role: string;
  title: string;
  courseLabel: string;
  linkedBookId: string;
  summary: string;
  outcome: string;
  reflowedToContent: boolean;
  createdAt: string;
}

export const INITIAL_SHOWCASE_WORKS: ShowcaseWork[] = [
  {
    id: 'work-1',
    author: '陈屿',
    role: '14 年传统外贸采购经理',
    title: '供应商报价核验清单与 HTML 交互自检页',
    courseLabel: '¥69 技能树 · Part 2 实操',
    linkedBookId: 'entry-69-skilltree',
    summary: '把十几年外贸踩坑经验写成结构化提示词与 HTML 自检卡片，零碎时间每天沉淀一篇行业实操帖。',
    outcome: '小红书单篇自然收藏 420+，跑通第二曲线首轮咨询',
    reflowedToContent: true,
    createdAt: '2026-12-27',
  },
  {
    id: 'work-2',
    author: '苏晚',
    role: '建筑空间设计师（A01 线）',
    title: '空间提案风格引擎与个人转型案例主页',
    courseLabel: '第三章 · 设计师学 AI（A01 承接）',
    linkedBookId: 'core-ch3-design',
    summary: '左手用 A01 工作流将方案初稿提速 3 倍，右手用第三章方法把设计审美经验封装成数字产品。',
    outcome: '主业提效同时接到 2 个设计顾问复购单',
    reflowedToContent: true,
    createdAt: '2026-12-28',
  },
  {
    id: 'work-3',
    author: '周明远',
    role: '前传统制造运营总监',
    title: '经验蒸馏 Skill 原型：工厂巡检异常诊断助手',
    courseLabel: '¥59 诊断 → ¥3288 陪跑营',
    linkedBookId: 'vault-3288-cohort',
    summary: '通过 59 元诊断锁定细分行业痛点，在 3288 陪跑中把脑子里的管理口诀蒸馏成 AI 可调用 Skill。',
    outcome: '已交付首家中小企业内训试点',
    reflowedToContent: false,
    createdAt: '2026-12-29',
  },
];

export interface LiveQaRecord {
  id: string;
  date: string;
  host: string;
  topic: string;
  duration: string;
  tags: string;
  takeaways: string[];
  linkedBookId: string;
}

export const INITIAL_QA_RECORDS: LiveQaRecord[] = [
  {
    id: 'qa-1',
    date: '2026-12-29',
    host: '小宙 Jayden × Ember',
    topic: '2026-12-29 架构定版复盘：Shan 骨架 + Brui 慢信任货架与触点串联法',
    duration: '74 分钟',
    tags: '触点串联 · A04/A01分流 · 四处菜单',
    takeaways: [
      'A04 专注中年传统职业者（九成传统职业者 + 一成设计师示例），A01 保持设计师独立货架（99/399/599）不混流。',
      '放弃 Skool，用微信免费群作为核心社群：小红书群只留人发预告，微信欢迎语讲清免费与付费权益。',
      '59 诊断与 199 一对一不靠公域帖子硬卖，坚持在「飞书尾页 / 欢迎语 / 群公告 / 免费课结尾」四处露出同一张菜单。',
    ],
    linkedBookId: 'free-funnel-cta',
  },
  {
    id: 'qa-2',
    date: '2026-12-25',
    host: '小宙老师',
    topic: '为什么把 69 元入门做成「原创动画 + HTML 互动练习室」技能树',
    duration: '58 分钟',
    tags: '69元入门 · 原创版权 · 纯HTML无空播放器',
    takeaways: [
      '借鉴张滚滚 107 集 8 阶段结构顺序，讲稿与卡通动画坚持原创，兼顾知识产权合规与高完课率。',
      '视频走对象存储与 CDN 短期签名播放，体验卡防下载带水印，纯 HTML 课直进互动不渲染空播放器。',
    ],
    linkedBookId: 'entry-69-skilltree',
  },
  {
    id: 'qa-3',
    date: '2026-12-18',
    host: '小宙老师 × 小悠',
    topic: '双蒸馏系统答疑：先「蒸馏工作（经验成 Skill）」再「蒸馏表达（Q 计划）」',
    duration: '62 分钟',
    tags: '蒸馏工作 · Q计划2.0 · 合规表达',
    takeaways: [
      '小红书内容严守合规词库：不说“创业赚钱”，用「经验蒸馏、第二曲线、内容资产」建立长期信任。',
      '拿完 Skill 后用 Q 计划 2.0 跑通内容表达，形成持续留存与复购。',
    ],
    linkedBookId: 'sys-project-q',
  },
];

export interface HomeworkSubmissionItem {
  id: string;
  studentName: string;
  lessonId: string;
  lessonTitle: string;
  bookId: string;
  bookTitle: string;
  content: string;
  submittedAt: string;
  reviewStatus: 'pending' | 'approved' | 'featured';
  mentorFeedback?: string;
}

export const INITIAL_HOMEWORK_QUEUE: HomeworkSubmissionItem[] = [
  {
    id: 'hw-init-1',
    studentName: '林溪（38岁·资深财税顾问）',
    lessonId: 'zgg-s3',
    lessonTitle: 'Part 1 · 阶段 5-8：首个个人 HTML 展示卡片',
    bookId: 'entry-69-skilltree',
    bookTitle: '¥69 入门课：张滚滚式 AI 技能树全阶',
    content:
      '用沙盒做出了「中小微企业年度税务体检自检卡」，把 12 年财税审核口诀放了进去，想预约 ¥59 诊断看怎么做成完整 Skill。',
    submittedAt: '2026-12-29 11:20',
    reviewStatus: 'pending',
  },
  {
    id: 'hw-init-2',
    studentName: '顾北（建筑设计师 · A01 线）',
    lessonId: 'c3-1',
    lessonTitle: '3.1 设计师的两条路：左手提效右手转型',
    bookId: 'core-ch3-design',
    bookTitle: '第三章 · 设计师为什么学 AI（可单拆）',
    content:
      '梳理完了自己过去 10 年商业空间灯光的验收标准，准备先发 5 篇实测笔记验证选题，再打包成轻咨询。',
    submittedAt: '2026-12-28 20:15',
    reviewStatus: 'approved',
    mentorFeedback:
      '小宙老师：方向非常稳！记住小红书合规表达用「经验蒸馏与第二曲线」，结尾顺手挂上四处同款菜单。',
  },
];

export interface OperationsLearnerRow {
  id: string;
  name: string;
  tier: string;
  pathStage: string;
  completedLessons: number;
  totalLessons: number;
  htmlSyncCount: number;
  lastActive: string;
}

export const INITIAL_OPERATIONS_LEARNERS: OperationsLearnerRow[] = [
  {
    id: 'lr-1',
    name: '陈屿（外贸采购）',
    tier: '¥999 四章全包',
    pathStage: '04 发布 / 交付',
    completedLessons: 9,
    totalLessons: 11,
    htmlSyncCount: 4,
    lastActive: '1 小时前',
  },
  {
    id: 'lr-2',
    name: '林溪（财税顾问）',
    tier: '¥69 技能树 + ¥59 诊断',
    pathStage: '02 跟练',
    completedLessons: 4,
    totalLessons: 6,
    htmlSyncCount: 3,
    lastActive: '刚刚',
  },
  {
    id: 'lr-3',
    name: '苏晚（A01 设计师）',
    tier: 'A01 专柜 + 第3章',
    pathStage: '05 复盘进阶',
    completedLessons: 10,
    totalLessons: 10,
    htmlSyncCount: 4,
    lastActive: '今天',
  },
  {
    id: 'lr-4',
    name: '陆嘉禾（制造业主管）',
    tier: '微信免费群 · 3节试听',
    pathStage: '01 入门',
    completedLessons: 2,
    totalLessons: 3,
    htmlSyncCount: 1,
    lastActive: '3 小时前',
  },
];

export interface ContentReflowItem {
  id: string;
  sourceType: '作品墙精选' | '直播答疑精华' | '学员作业';
  title: string;
  targetChannel: '小红书图文（AI资讯）' | '小红书视频（AI概念动画）' | '微信免费群福利帖';
  ctaDestination: string;
  status: 'draft' | 'published';
}

export const INITIAL_CONTENT_REFLOW: ContentReflowItem[] = [
  {
    id: 'rf-1',
    sourceType: '作品墙精选',
    title: '14 年外贸采购把供应商核验口诀蒸馏成 HTML 自检卡，零碎时间沉淀第二曲线',
    targetChannel: '小红书图文（AI资讯）',
    ctaDestination: '留言「AI学习」→ 进小红书群留人 → 微信免费群领职场人版飞书 + 3 节免费课',
    status: 'published',
  },
  {
    id: 'rf-2',
    sourceType: '直播答疑精华',
    title: '3 分钟动画讲清：为什么有 10 年经验的中年职场人比年轻人更适合做 AI 经验蒸馏',
    targetChannel: '小红书视频（AI概念动画）',
    ctaDestination: '评论「AI学习」领飞书手册，尾页自然露出 69 / 59 / 199 菜单',
    status: 'published',
  },
  {
    id: 'rf-3',
    sourceType: '学员作业',
    title: '财税老手 1 天跑通税务自检沙盒：把隐性经验变成内容资产的 3 个步骤',
    targetChannel: '微信免费群福利帖',
    ctaDestination: '群内直通 yojo.yingmind.com 解锁 ¥69 完整技能树与 ¥59 经验诊断',
    status: 'draft',
  },
];
