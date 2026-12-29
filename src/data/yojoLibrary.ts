export type LibraryWingId =
  | 'overview'
  | 'atrium-free'
  | 'wing-entry-69'
  | 'hall-core-999'
  | 'vault-flagship'
  | 'gallery-system';

export type LightingMood = 'warm-evening' | 'morning-sun';

export type LessonFormat = 'video-html' | 'html-only' | 'video-only' | 'doc-file';

export type AccessPolicy = 'free' | 'trial-card' | 'paid';

export type PublishStatus = 'draft' | 'scheduled' | 'published' | 'hidden' | 'archived';

export interface VideoBlock {
  vodAssetId: string;
  duration: string;
  cdnSignedTtlMin: number;
  allowDownload: boolean;
  watermarkEnabled: boolean;
  chapters: { time: string; label: string }[];
  subtitleSummary: string;
}

export interface HtmlPackageBlock {
  packageVersion: string;
  entryTitle: string;
  sandboxCode: string;
  completionEventKey: string;
}

export interface PromptBlock {
  label: string;
  content: string;
}

export interface FileResource {
  name: string;
  size: string;
  type: string;
}

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  deliverable: string;
  video?: VideoBlock;
  htmlPackage?: HtmlPackageBlock;
  articleMarkdown?: string;
  prompts?: PromptBlock[];
  files?: FileResource[];
  homeworkPrompt?: string;
}

export interface CourseVersionSnapshot {
  version: string;
  updatedAt: string;
  author: string;
  changelog: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  accessPolicy: AccessPolicy;
  lessons: CourseLesson[];
}

export interface OpenSourceMeta {
  author: string;
  license: string;
  episodeCount: number;
  totalDuration: string;
  liveUrl: string;
  repoUrl: string;
  integrationNote: string;
}

export interface CourseBook {
  id: string;
  callNumber: string;
  wingId: Exclude<LibraryWingId, 'overview'>;
  bayIndex: number;
  shelfRow: number;
  title: string;
  subtitle: string;
  priceLabel: string;
  tierName: string;
  funnelRole: string;
  channelHint: string;
  spineColor: string;
  accentColor: string;
  thickness: number;
  height: number;
  summary: string;
  nextStepId?: string;
  accessPolicy: AccessPolicy;
  publishStatus: PublishStatus;
  scheduledAt?: string;
  currentVersion: string;
  versionHistory: CourseVersionSnapshot[];
  lessons: CourseLesson[];
  openSource?: OpenSourceMeta;
  isCustom?: boolean;
}

export function detectLessonFormat(lesson: CourseLesson): LessonFormat {
  const hasVideo = Boolean(lesson.video);
  const hasHtml = Boolean(lesson.htmlPackage);
  if (hasVideo && hasHtml) return 'video-html';
  if (!hasVideo && hasHtml) return 'html-only';
  if (hasVideo && !hasHtml) return 'video-only';
  return 'doc-file';
}

export const LESSON_FORMAT_LABEL: Record<LessonFormat, string> = {
  'video-html': '视频 + HTML 跟练',
  'html-only': '纯 HTML 互动讲义',
  'video-only': '纯视频 + 章节摘要',
  'doc-file': '图文 / 清单 / 文件课',
};

export const ACCESS_POLICY_LABEL: Record<AccessPolicy, string> = {
  free: '公开免费',
  'trial-card': '体验卡 · 防下载水印',
  paid: '付费解锁 · 签名播放',
};

export const PUBLISH_STATUS_LABEL: Record<PublishStatus, string> = {
  draft: '草稿',
  scheduled: '定时发布',
  published: '已上架',
  hidden: '已隐藏',
  archived: '已下架',
};

export const BRAND_STRATEGY = {
  siteName: 'YojoAicademy',
  domain: 'yojo.yingmind.com',
  slogan:
    '协助中年上班族和自由职业者，把零碎时间变内容资产，用 AI 和社交媒体放大个体价值。',
  persona: '小宙 Jayden · 意留子建筑师（20年经验）· 中年职场人专业经验蒸馏师',
  ctaKeyword: 'AI学习',
  goldStandard:
    '触点串联法：帖子只喊「AI学习」、标题筛人群结果、简介放货架；59 诊断与 199 一对一不靠帖子硬卖，在「飞书文档尾页 / 微信欢迎语 / 微信群公告 / 免费课结尾」四处露出同一张菜单。',
  complianceNote:
    '小红书合规表达：不提“创业赚钱/快速变现”，统一使用「经验蒸馏」「第二曲线」「把多年经验变成内容资产」。',
  ipComplianceNote:
    '知识产权原则：学习张滚滚《AI 技能树》结构与选题顺序，YOJO 商用课程的讲稿、动画与 HTML 练习室保持原创，开源原站保留 MIT 署名与外链参考。',
};

export interface LibraryWing {
  id: LibraryWingId;
  shortLabel: string;
  name: string;
  englishName: string;
  priceRange: string;
  description: string;
  funnelStage: string;
  accentHex: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

export const LIBRARY_WINGS: LibraryWing[] = [
  {
    id: 'overview',
    shortLabel: '全景漫游',
    name: 'YojoAicademy 3D 知识图书馆',
    englishName: 'Grand Rotunda Overview',
    priceRange: 'yojo.yingmind.com',
    description:
      '协助中年上班族和自由职业者，把零碎时间变内容资产，用 AI 和社交媒体放大个体价值。',
    funnelStage: '2026-12-29 触点串联定版',
    accentHex: '#d4a359',
    cameraPosition: [0, 4.3, 12.2],
    cameraTarget: [0, 4.4, -5.2],
  },
  {
    id: 'atrium-free',
    shortLabel: '免费三节大厅',
    name: '中庭 · 微信免费群与三节试听课',
    englishName: 'Atrium · CTA AI学习 & Free 3 Lessons',
    priceRange: 'Free · ¥0',
    description:
      'A04 统一 CTA「AI学习」→ 小红书群留人 → 微信免费群领职场人版飞书文档 + yojo.yingmind.com 解锁三节免费课（Part 1 两集 + Part 2 第一节）。',
    funnelStage: '前端承接 · 微信免费社群（无 Skool）',
    accentHex: '#b83b28',
    cameraPosition: [0.15, 2.65, 6.7],
    cameraTarget: [0, 1.15, 2.6],
  },
  {
    id: 'wing-entry-69',
    shortLabel: '启航与诊断 ¥69/59',
    name: '东翼 · ¥69 技能树与 ¥59/¥199 诊断馆',
    englishName: 'East Wing · ¥69 Skill Tree, FL88, ¥59 & ¥199',
    priceRange: '¥69 · FL88 · ¥59 · ¥199/1H',
    description:
      '¥69 入门切片（107 集 AI 技能树原生内嵌 + Part 2 试读）→ FL88 点对点加课 → 四处菜单露出 ¥59 经验诊断与 ¥199×1H 一对一咨询。',
    funnelStage: '低门槛转化 · 诊断分流',
    accentHex: '#d8a962',
    cameraPosition: [3.2, 2.5, 1.6],
    cameraTarget: [8.85, 1.8, 0.0],
  },
  {
    id: 'hall-core-999',
    shortLabel: '主馆四章 ¥999',
    name: '主馆 · ¥999 四章核心体系馆',
    englishName: 'Grand Apse · ¥999 Four-Chapter Core',
    priceRange: '¥999 全包（第3章可单拆）',
    description:
      '一章 AI 概念技能树（69直通）、二章 中年职场人经验提取（接59诊断）、三章 设计师学 AI（A01口播承接/可单卖）、四章 产品化与 OPC（仅限全包不单卖）。',
    funnelStage: '核心主课 · 完整交付',
    accentHex: '#c88b4b',
    cameraPosition: [0, 3.2, -1.5],
    cameraTarget: [0, 2.5, -10.8],
  },
  {
    id: 'vault-flagship',
    shortLabel: '陪跑营 & A01专柜',
    name: '西翼 · ¥3288 陪跑营与 A01 设计师独立柜',
    englishName: 'West Wing · ¥3288 Cohort & A01 Designer Shelf',
    priceRange: '¥3288 陪跑 · A01 独立线',
    description:
      '左柜承接 59 诊断后的 ¥3288 陪跑业务；右柜严格隔离 A01 设计师独立产品线（99 mini / 399 Vol.9 Ultra / 599 AR77 / 建筑 AI 可视化工作台），不混入 A04。',
    funnelStage: '深度陪跑 · A01 独立货架',
    accentHex: '#b83b28',
    cameraPosition: [-3.2, 2.5, 1.6],
    cameraTarget: [-8.85, 1.8, 0.0],
  },
  {
    id: 'gallery-system',
    shortLabel: '双蒸馏系统 · Q计划',
    name: '穹顶阁 · 蒸馏工作（内）与蒸馏表达 Q 计划（外）',
    englishName: 'System Gallery · Work Distillation & Project Q',
    priceRange: '双引擎系统资产',
    description:
      '对内打造第一套「蒸馏工作（个人 AI 工作库，把多年经验蒸馏成 Skill，待产品化）」；对外连接第二套「蒸馏表达（Q 计划 2.0，内容 AI 生产系统）」。',
    funnelStage: '长期复利 · 双蒸馏体系',
    accentHex: '#d4a359',
    cameraPosition: [0, 7.6, -2.8],
    cameraTarget: [0, 6.7, -11.4],
  },
];

// Reusable interactive HTML sandbox package templates that postMessage completion back to host
export const HTML_SANDBOX_TEMPLATES = {
  htmlCardBuilder: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<style>
  body { margin:0; padding:18px; font-family:-apple-system,BlinkMacSystemFont,"Noto Sans SC",sans-serif; background:#14110f; color:#f4ede2; }
  .wrap { max-width:520px; margin:0 auto; }
  h3 { margin:0 0 6px; font-size:16px; color:#e6c280; }
  p { margin:0 0 14px; font-size:13px; color:#b5a898; line-height:1.5; }
  label { display:block; font-size:12px; color:#cfc2b2; margin-bottom:5px; }
  input, select { width:100%; box-sizing:border-box; padding:8px 10px; margin-bottom:10px; border-radius:6px; border:1px solid rgba(212,163,89,0.28); background:#1f1916; color:#f4ede2; font-size:13px; }
  .preview { border:1px solid rgba(212,163,89,0.3); border-radius:10px; padding:16px; background:linear-gradient(135deg,#211a15,#171310); margin:12px 0; }
  .preview-title { font-size:17px; font-weight:700; color:#f8f1e5; }
  .preview-sub { font-size:12px; color:#d4a359; margin-top:4px; }
  button { width:100%; padding:10px 14px; border:0; border-radius:8px; background:#d4a359; color:#18120d; font-weight:600; font-size:13px; cursor:pointer; }
  button:hover { background:#e2b66e; }
  .done { margin-top:10px; font-size:12px; color:#86c5a3; display:none; }
</style>
</head>
<body>
<div class="wrap">
  <h3>HTML 沙盒互动实验：中年职场人经验资产卡片</h3>
  <p>此互动讲义运行在独立版本包沙盒容器内，将你的职业经验压缩为一句可对外传播的「第二曲线定位」，点击确认自动回传完成状态。</p>
  <label>你的行业与年限</label>
  <input id="nameInput" value="15年传统制造业供应链主管" />
  <label>首选蒸馏方向</label>
  <select id="roleInput">
    <option>蒸馏工作：把多年判断标准做成 AI Skill</option>
    <option>蒸馏表达：用零碎时间沉淀行业内容资产</option>
    <option>双轨并行：先出 HTML 工具卡，再建 Q 计划账号</option>
  </select>
  <div class="preview">
    <div class="preview-title" id="outName">15年传统制造业供应链主管</div>
    <div class="preview-sub" id="outRole">蒸馏工作：把多年判断标准做成 AI Skill</div>
  </div>
  <button id="completeBtn">确认定位并回传完成状态</button>
  <div class="done" id="doneMsg">已回传完成信号 (YOJO_HTML_LESSON_COMPLETE) 至学习中心进度系统。</div>
</div>
<script>
  const nameInput = document.getElementById('nameInput');
  const roleInput = document.getElementById('roleInput');
  const outName = document.getElementById('outName');
  const outRole = document.getElementById('outRole');
  const sync = () => {
    outName.textContent = nameInput.value || '未命名职场人';
    outRole.textContent = roleInput.value;
  };
  nameInput.addEventListener('input', sync);
  roleInput.addEventListener('change', sync);
  document.getElementById('completeBtn').addEventListener('click', () => {
    document.getElementById('doneMsg').style.display = 'block';
    window.parent.postMessage({ type: 'YOJO_HTML_LESSON_COMPLETE', score: 100 }, '*');
  });
</script>
</body>
</html>`,

  promptMatrixInteractive: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<style>
  body { margin:0; padding:18px; font-family:-apple-system,BlinkMacSystemFont,"Noto Sans SC",sans-serif; background:#14110f; color:#f4ede2; }
  h3 { margin:0 0 6px; font-size:16px; color:#e6c280; }
  p { margin:0 0 12px; font-size:13px; color:#b5a898; line-height:1.5; }
  .item { display:flex; align-items:flex-start; gap:10px; padding:10px; border:1px solid rgba(212,163,89,0.2); border-radius:8px; margin-bottom:8px; background:#1d1714; cursor:pointer; }
  .item input { margin-top:3px; accent-color:#d4a359; }
  .bar { height:6px; background:#2a221d; border-radius:4px; overflow:hidden; margin:12px 0; }
  .fill { height:100%; width:0%; background:#d4a359; transition:width 0.2s ease; }
  button { width:100%; padding:10px; border:0; border-radius:8px; background:#d4a359; color:#18120d; font-weight:600; cursor:pointer; opacity:0.5; }
  button.ready { opacity:1; }
</style>
</head>
<body>
  <h3>纯 HTML 互动讲义：经验蒸馏 3 步自检器</h3>
  <p>本节无视频，直接进入互动讲义，不显示空播放器。完成以下 3 项经验拆解后即可提交，末尾可查看 59 元诊断菜单。</p>
  <label class="item"><input type="checkbox" class="chk" /><span>1. 挑出 1 个过去 5 年里同事/客户常找你请教的具体难题</span></label>
  <label class="item"><input type="checkbox" class="chk" /><span>2. 写清「输入信息 → 老手判断口诀 → 最终交付物」三段结构</span></label>
  <label class="item"><input type="checkbox" class="chk" /><span>3. 用 AI 跑通 1 次真实案例测试，验证是否达到你 80% 专业水准</span></label>
  <div class="bar"><div class="fill" id="fill"></div></div>
  <button id="submitBtn" disabled>请先勾选全部 3 项自检</button>
<script>
  const chks = Array.from(document.querySelectorAll('.chk'));
  const fill = document.getElementById('fill');
  const btn = document.getElementById('submitBtn');
  const update = () => {
    const done = chks.filter(c => c.checked).length;
    fill.style.width = (done / chks.length * 100) + '%';
    if (done === chks.length) {
      btn.disabled = false;
      btn.classList.add('ready');
      btn.textContent = '已完成全部跟练 · 同步进度至学习中心';
    } else {
      btn.disabled = true;
      btn.classList.remove('ready');
      btn.textContent = '已完成 ' + done + '/3 项，请继续勾选';
    }
  };
  chks.forEach(c => c.addEventListener('change', update));
  btn.addEventListener('click', () => {
    btn.textContent = '已回传完成状态 ✓';
    window.parent.postMessage({ type: 'YOJO_HTML_LESSON_COMPLETE', score: 100 }, '*');
  });
</script>
</body>
</html>`,
};

function makeSnapshot(
  version: string,
  updatedAt: string,
  author: string,
  changelog: string,
  data: {
    title: string;
    subtitle: string;
    priceLabel: string;
    accessPolicy: AccessPolicy;
    lessons: CourseLesson[];
  },
): CourseVersionSnapshot {
  return {
    version,
    updatedAt,
    author,
    changelog,
    title: data.title,
    subtitle: data.subtitle,
    priceLabel: data.priceLabel,
    accessPolicy: data.accessPolicy,
    lessons: data.lessons,
  };
}

const RAW_BOOKS: CourseBook[] = [
  // ================= ATRIUM: FREE HALL (微信免费群 + 飞书 + 三节免费课，无 Skool) =================
  {
    id: 'free-funnel-cta',
    callNumber: 'F-01',
    wingId: 'atrium-free',
    bayIndex: 0,
    shelfRow: 0,
    title: 'CTA「AI学习」飞书手册与微信免费群',
    subtitle: '职场人版免费飞书（与设计师版分开）+ yojo.yingmind.com',
    priceLabel: 'Free · 入群领',
    tierName: '中庭免费大厅',
    funnelRole: '触点串联第一站 · 小红书群留人转微信私域',
    channelHint: 'A04 / B01 统一留言「AI学习」→ 微信免费群持续更新',
    spineColor: '#2d5a4c',
    accentColor: '#d9b578',
    thickness: 0.24,
    height: 1.08,
    summary:
      '2026-12-29 定版免费承接层（无 Skool）：小红书群仅发福利预告留人，微信免费群作为主社群，入群即领「普通人/职场人版 AI 学习免费飞书文档」+ yojo.yingmind.com 入口，持续更新的指令大全只在微信群内发放；设计师来访额外加发设计师福利包。',
    nextStepId: 'free-3-lessons',
    accessPolicy: 'free',
    publishStatus: 'published',
    currentVersion: 'v2.0.0',
    versionHistory: [],
    lessons: [
      {
        id: 'f01-1',
        title: '01. 普通人 AI 学习免费飞书文档（职场人专版）',
        duration: '图文 + 清单',
        deliverable: '职场人版 AI 学习路线与工具白名单',
        articleMarkdown:
          '专为 25–45 岁传统职业者与自由职业者整理，与 A01 设计师资料严格分开。文末统一附带「YOJO 四处同款服务菜单」（三节免费课 / ¥69 技能树 / ¥59 经验诊断 / ¥199×1H 一对一）。',
        prompts: [
          {
            label: '职场人零碎时间经验盘点指令',
            content:
              '我是一名有【填写年限】年经验的【填写传统职业】。请帮我找出 3 个别人经常向我请教、且可以用 AI 整理成「内容资产」或「经验 Skill」的细分切入点。',
          },
        ],
        files: [
          { name: '普通人AI学习免费飞书手册_职场人版.pdf', size: '2.6 MB', type: '飞书导出' },
          { name: '微信群专属_高频AI指令大全.md', size: '142 KB', type: '群内更新' },
        ],
      },
      {
        id: 'f01-2',
        title: '02. 体验纯 HTML 互动讲义：经验蒸馏 3 步自检',
        duration: '纯 HTML · 8 分钟',
        deliverable: '首个可蒸馏经验主题',
        htmlPackage: {
          packageVersion: 'pkg-v2.0.0',
          entryTitle: '经验蒸馏 3 步自检器',
          sandboxCode: HTML_SANDBOX_TEMPLATES.promptMatrixInteractive,
          completionEventKey: 'YOJO_HTML_LESSON_COMPLETE',
        },
        homeworkPrompt: '在微信免费群里晒出你的 3 步自检结果，解锁群内每周更新指令库。',
      },
    ],
  },
  {
    id: 'free-3-lessons',
    callNumber: 'F-02',
    wingId: 'atrium-free',
    bayIndex: 0,
    shelfRow: 0,
    title: '三节免费试听课（Part 1×2 + Part 2×1）',
    subtitle: '网站免费解锁 · 张滚滚式原创动画 + 互动讲义 · 满意升级 ¥69',
    priceLabel: 'Free · 3节',
    tierName: '中庭免费大厅',
    funnelRole: '试吃路线课 · 承接 ¥69 完整课与 ¥59 诊断菜单',
    channelHint: '微信免费群 → yojo.yingmind.com 解锁三节免费课',
    spineColor: '#3a6b5c',
    accentColor: '#e2c58a',
    thickness: 0.28,
    height: 1.15,
    summary:
      '2026-12-29 定版免费三节结构：Part 1（AI 概念基础两集）+ Part 2（中年职场人为什么学 AI 第一节）。借鉴张滚滚式卡通讲概念 + HTML 互动结构，讲稿与动画全部原创，结尾统一露出 YOJO 菜单，满意即可在网站 ¥69 解锁完整入门课。',
    nextStepId: 'entry-69-skilltree',
    accessPolicy: 'trial-card',
    publishStatus: 'published',
    currentVersion: 'v2.0.0',
    versionHistory: [],
    lessons: [
      {
        id: 'f02-1',
        title: '免费第 1 节（Part 1）：AI 概念基础一 · 普通人别追工具，要建技能树',
        duration: '动画短课 · 10 分钟',
        deliverable: 'AI 能力边界与核对意识',
        video: {
          vodAssetId: 'vod_yojo_free_p1_01',
          duration: '10:18',
          cdnSignedTtlMin: 15,
          allowDownload: false,
          watermarkEnabled: true,
          chapters: [
            { time: '00:00', label: '为什么收藏 100 篇 Prompt 还是不会用' },
            { time: '04:15', label: '卡通拆解：大模型到底擅长与不擅长什么' },
            { time: '07:50', label: '建立你的 8 阶段 AI 技能树全景图' },
          ],
          subtitleSummary:
            '体验卡/免费试听视频托管于点播 CDN，开启防下载与动态水印规则，讲稿与卡通动画由 YOJO 原创制作。',
        },
      },
      {
        id: 'f02-2',
        title: '免费第 2 节（Part 1）：AI 概念基础二 · 用结构化对话让 AI 一次出好稿',
        duration: '动画 + HTML · 12 分钟',
        deliverable: '首张职场经验定位卡',
        video: {
          vodAssetId: 'vod_yojo_free_p1_02',
          duration: '08:40',
          cdnSignedTtlMin: 15,
          allowDownload: false,
          watermarkEnabled: true,
          chapters: [
            { time: '00:00', label: '把模糊想法翻译成 AI 听得懂的三段指令' },
            { time: '04:50', label: '进入下方 HTML 沙盒完成 3 分钟实操' },
          ],
          subtitleSummary: '看完 8 分钟原创动画后，直接在下方独立 HTML 沙盒内完成练习。',
        },
        htmlPackage: {
          packageVersion: 'pkg-v2.0.1',
          entryTitle: '中年职场人经验资产定位卡',
          sandboxCode: HTML_SANDBOX_TEMPLATES.htmlCardBuilder,
          completionEventKey: 'YOJO_HTML_LESSON_COMPLETE',
        },
      },
      {
        id: 'f02-3',
        title: '免费第 3 节（Part 2 试读）：中年职场人如何把多年经验蒸馏成第二曲线',
        duration: '纯 HTML + 图文 · 15 分钟',
        deliverable: '个人第二曲线路径选择 + 统一服务菜单',
        articleMarkdown:
          '20 年行业经验不是包袱，而是 AI 时代最稀缺的判断标准。本节展示「蒸馏工作（经验成 Skill）→ 蒸馏表达（Q 计划内容资产）」全景路线，文末露出 ¥69 完整入门课与 ¥59 经验诊断入口。',
        htmlPackage: {
          packageVersion: 'pkg-v2.0.2',
          entryTitle: '经验蒸馏 3 步自检（免费课结尾承接）',
          sandboxCode: HTML_SANDBOX_TEMPLATES.promptMatrixInteractive,
          completionEventKey: 'YOJO_HTML_LESSON_COMPLETE',
        },
        homeworkPrompt: '完成 3 节试听后，写下你最想用 AI 提效或沉淀为内容资产的 1 项老本行经验。',
      },
    ],
  },
  {
    id: 'free-evidence-ar77',
    callNumber: 'F-03',
    wingId: 'atrium-free',
    bayIndex: 0,
    shelfRow: 0,
    title: '建筑师转型例证档案（AR77 仅作例证）',
    subtitle: '20 年意留子建筑师真实转型样本 · 不上 A04 货架',
    priceLabel: 'Free 阅览',
    tierName: '中庭免费大厅',
    funnelRole: '真实人物信任背书 · A04 一成示例串联 A01',
    channelHint: '仅作真实转型例证展示，设计师产品归西翼 A01 独立货架',
    spineColor: '#486058',
    accentColor: '#d4a359',
    thickness: 0.22,
    height: 1.05,
    summary:
      '遵循 2026-12-29 定版边界：AR77 等建筑师真实作品在 A04 中庭仅作为“传统职业者 20 年经验转型 AI”的真实人物例证，不混入普通人售卖货架；设计师访客可由此跳转西翼 A01 独立专柜。',
    nextStepId: 'vault-a01-shelf',
    accessPolicy: 'free',
    publishStatus: 'published',
    currentVersion: 'v1.1.0',
    versionHistory: [],
    lessons: [
      {
        id: 'f03-1',
        title: '01. 小宙 20 年建筑空间经验如何蒸馏为 AI 产品与内容资产',
        duration: '图文实证 · 8 分钟',
        deliverable: '360 行经验转型对照思路',
        articleMarkdown:
          'A04 内容坚持「九成给传统职业者，一成拿小宙自己设计师作 360 行示例」。本档案只讲方法迁移逻辑，不推销建筑设计工具。',
      },
    ],
  },

  // ================= EAST WING: ¥69 SKILL TREE, FL88, ¥59 诊断, ¥199×1H =================
  {
    id: 'entry-69-skilltree',
    callNumber: 'E-69',
    wingId: 'wing-entry-69',
    bayIndex: 0,
    shelfRow: 1,
    title: '¥69 入门课：张滚滚式 AI 技能树全阶',
    subtitle: 'Part 1（60-70% AI概念基础）+ Part 2 试读 · 原创动画与 HTML 练习室',
    priceLabel: '¥69 完整解锁',
    tierName: '东翼启航与诊断馆',
    funnelRole: '999 入门切片 · 第一章完整 + 第二章试读',
    channelHint: '三节免费课满意后在 yojo.yingmind.com 解锁',
    spineColor: '#1f4e5f',
    accentColor: '#e6c27a',
    thickness: 0.32,
    height: 1.24,
    summary:
      '2026-12-29 定版 ¥69 课程系统核心：参考 MIT 开源《张滚滚的 AI 技能树》（107 集 8 阶段）结构与选题顺序，YOJO 团队坚持讲稿、动画与 HTML 互动练习室原创开发；包含 Part 1 AI 概念基础（占 60-70%，持续更新）+ Part 2 中年职场人 AI 课试读，是 ¥999 四章主课的高性价比入门切片。',
    nextStepId: 'entry-59-diagnosis',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v2.2.0',
    versionHistory: [],
    openSource: {
      author: '张滚滚 (@zarockfat)',
      license: 'MIT License（结构参考 · YOJO 讲稿动画原创）',
      episodeCount: 107,
      totalDuration: '约 3 小时 15 分钟（原开源参考）',
      liveUrl: 'https://zarockfat.github.io/zhanggungun-ai-course/',
      repoUrl: 'https://github.com/zarockfat/zhanggungun-ai-course',
      integrationNote:
        '版权合规声明：YOJO 69 元入门体系学习借鉴张滚滚《AI 技能树》8 阶段结构顺序，商用讲稿、卡通动画与浏览器互动讲义均为原创制作；此处保留 MIT 原作者署名与开源原站入口供学员免费对照扩展阅读。',
    },
    lessons: [
      {
        id: 'zgg-s1',
        title: 'Part 1 · 阶段 1-2：认识 AI 与主流工具上手（对应 01–20 集结构）',
        duration: '动画 + HTML · 25 分钟',
        deliverable: 'AI 边界清单与主力工具箱配置',
        video: {
          vodAssetId: 'vod_yojo_69_p1_01',
          duration: '14:30',
          cdnSignedTtlMin: 15,
          allowDownload: false,
          watermarkEnabled: true,
          chapters: [
            { time: '00:00', label: 'AI 概念、模型幻觉与隐私安全边界' },
            { time: '07:20', label: '主流大模型横向小样对比实测' },
          ],
          subtitleSummary: '付费视频走 15 分钟短期签名 CDN，配合下方讲义清单零门槛上手。',
        },
        articleMarkdown:
          'Part 1 持续扩充中（占 69 元体系约 60–70%），帮零基础中年职场人一次性扫除 AI 概念盲区。',
      },
      {
        id: 'zgg-s2',
        title: 'Part 1 · 阶段 3-4：提示词工程与办公/内容实操（对应 21–65 集结构）',
        duration: '纯 HTML + Prompt · 30 分钟',
        deliverable: '高频工作流指令库（可直接抄）',
        articleMarkdown:
          '无多余空播放器，直接提供可复制的职场提示词模板与 HTML 互动自检，覆盖日常办公、文案、复盘与客户沟通。',
        prompts: [
          {
            label: '职场老手经验转标准指令模板',
            content:
              '你是拥有 15 年实战经验的行业顾问。请根据我粘贴的原始沟通记录，按「核心痛点 → 风险预警 → 3 条可执行建议」输出一份可直接发给客户的专业简报。',
          },
        ],
        htmlPackage: {
          packageVersion: 'pkg-69-v2.2.0',
          entryTitle: '经验蒸馏 3 步自检练习室',
          sandboxCode: HTML_SANDBOX_TEMPLATES.promptMatrixInteractive,
          completionEventKey: 'YOJO_HTML_LESSON_COMPLETE',
        },
      },
      {
        id: 'zgg-s3',
        title: 'Part 1 · 阶段 5-8：知识库、自动化、Agent 与小产品落地（对应 66–107 集结构）',
        duration: '视频 + HTML 沙盒 · 35 分钟',
        deliverable: '首个个人 HTML 展示卡片 / 小工具原型',
        video: {
          vodAssetId: 'vod_yojo_69_p1_03',
          duration: '18:10',
          cdnSignedTtlMin: 15,
          allowDownload: false,
          watermarkEnabled: true,
          chapters: [
            { time: '00:00', label: '私有知识库 RAG 与工作流串联概念' },
            { time: '08:40', label: '什么是智能体 Agent 与 Skill 技能包' },
            { time: '13:15', label: '用自然语言生成你的第一个 HTML 小网页' },
          ],
          subtitleSummary: '打通从概念到 HTML 交付的最后一公里，衔接 999 与 FL88 专题加课。',
        },
        htmlPackage: {
          packageVersion: 'pkg-69-v2.2.1',
          entryTitle: '个人经验资产 HTML 卡片沙盒',
          sandboxCode: HTML_SANDBOX_TEMPLATES.htmlCardBuilder,
          completionEventKey: 'YOJO_HTML_LESSON_COMPLETE',
        },
        homeworkPrompt: '提交你在沙盒生成的个人定位卡片，进入学员作品墙并可预约 ¥59 经验诊断。',
      },
      {
        id: 'zgg-p2',
        title: 'Part 2 试读 · 中年职场人 AI 课（承接 ¥59 诊断与 ¥999 第二章）',
        duration: '图文 + 诊断问卷 · 20 分钟',
        deliverable: '个人可蒸馏经验初筛清单',
        articleMarkdown:
          'Part 2 占入门体系约 40%，聚焦「有技术、有经验的传统职业者」如何把脑袋里的隐性方法论提取出来。试读满意后，可按需选择 ¥59 诊断或直通 ¥999 四章系统课。',
      },
    ],
  },
  {
    id: 'entry-fl88-node',
    callNumber: 'E-FL88',
    wingId: 'wing-entry-69',
    bayIndex: 0,
    shelfRow: 0,
    title: 'FL88 · 点对点实操专题加课包',
    subtitle: '节点按需加课 · 针对具体业务与工具卡点逐个击破',
    priceLabel: 'FL88 节点加课',
    tierName: '东翼启航与诊断馆',
    funnelRole: '69 之后点对点延伸 · 999 节点增补',
    channelHint: '69 / 999 学员按实际业务需求节点选配',
    spineColor: '#2c4f6b',
    accentColor: '#d9b578',
    thickness: 0.24,
    height: 1.12,
    summary:
      '对应 2026-12-29 定版链路「69 入门课 → FL88 点对点课 → 59 诊断 / 999 节点加课」。以小模块、纯 HTML/模板包为主，解决单个高频工具或交付场景（如 Codex 小工具、落地页模板）的点对点落地问题。',
    nextStepId: 'entry-59-diagnosis',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v1.1.0',
    versionHistory: [],
    lessons: [
      {
        id: 'fl88-1',
        title: '01. 单点突破包：HTML 商业展示页 & 轻量工具源码合集',
        duration: '文件 + 模板包',
        deliverable: '即改即用的个人业务 HTML 页面',
        articleMarkdown:
          '无视频轻量化交付，小宙老师可在运营后台按热点场景持续上架新的点对点加课节点。',
        files: [
          { name: 'YOJO_FL88_HTML商业展示页模板包.zip', size: '4.2 MB', type: '源码包' },
          { name: 'Codex轻量工具拆解清单.md', size: '54 KB', type: '指令清单' },
        ],
      },
    ],
  },
  {
    id: 'entry-59-diagnosis',
    callNumber: 'E-59',
    wingId: 'wing-entry-69',
    bayIndex: 1,
    shelfRow: 1,
    title: '¥59 中年职场人经验蒸馏诊断',
    subtitle: '帖子不硬卖 · 四处统一菜单露出 · 承接陪跑与第一套系统',
    priceLabel: '¥59 诊断',
    tierName: '东翼启航与诊断馆',
    funnelRole: '高意向筛选钩子 · 背后承接 ¥3288 陪跑与 999 体系',
    channelHint: '露出位：飞书尾页 / 微信欢迎语 / 群公告 / 免费课结尾',
    spineColor: '#365878',
    accentColor: '#ecd08c',
    thickness: 0.28,
    height: 1.18,
    summary:
      '2026-12-29 触点串联法核心变现节点：绝不靠公域帖子硬推，而是在四处同一张菜单自然承接。帮有多年经验的传统职业者梳理哪一段经历最值得蒸馏成 Skill 或内容资产，背后承接「第一套蒸馏工作系统」与 ¥3288 陪跑业务。',
    nextStepId: 'vault-3288-cohort',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v1.0.0',
    versionHistory: [],
    lessons: [
      {
        id: 'e59-1',
        title: '01. 课前经验盘点诊断表（纯图文 + 作业提交）',
        duration: '15 分钟填写',
        deliverable: '个人专业经验可蒸馏度评分卡',
        articleMarkdown:
          '请列出你过去 10 年最拿手的 3 项专业判断，以及客户/老板最常因为什么找你救火。提交后由小宙团队给出专属第二曲线路线建议。',
        files: [{ name: 'YOJO_59元经验蒸馏诊断表.docx', size: '86 KB', type: '诊断表' }],
        homeworkPrompt: '填写你的职业背景、核心经验与最想解决的变现/提效卡点，等待导师诊断反馈。',
      },
    ],
  },
  {
    id: 'entry-199-1h',
    callNumber: 'E-199',
    wingId: 'wing-entry-69',
    bayIndex: 1,
    shelfRow: 0,
    title: '¥199 × 1H 导师一对一深度咨询',
    subtitle: '对标 Shan 一对一 · 一小时梳理个人 AI 工作流与账号路径',
    priceLabel: '¥199 / 1H',
    tierName: '东翼启航与诊断馆',
    funnelRole: '深度一对一先顶高阶缺口 · 衔接 999 / Q计划 / 3288',
    channelHint: '四处统一菜单露出 · 预约制深度咨询',
    spineColor: '#415b76',
    accentColor: '#e8c783',
    thickness: 0.26,
    height: 1.14,
    summary:
      '对应 2026-12-29 定版「一对一咨询 1 小时 ¥199（对标 Shan 一对一）」。在 999 主课完全写完前，用高密度 1 小时深度对谈直接帮学员打通个人 AI 工作库规划、自媒体定位与商业闭环。',
    nextStepId: 'hall-ch2-midlife',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v1.0.0',
    versionHistory: [],
    lessons: [
      {
        id: 'e199-1',
        title: '01. 1 小时深度咨询议程与 30 天行动蓝图模板',
        duration: '60 分钟 1v1',
        deliverable: '定制化 30 天经验蒸馏与内容资产计划',
        articleMarkdown:
          '前 20 分钟盘点老本行护城河，中 20 分钟拆解 AI 提效与 Skill 化方案，后 20 分钟明确 Q 计划内容表达与变现路径。',
        homeworkPrompt: '提交预约前背景问卷及 3 个最迫切希望现场解决的问题。',
      },
    ],
  },

  // ================= MAIN HALL: ¥999 CORE 4-CHAPTER SYSTEM =================
  {
    id: 'core-ch1-ai',
    callNumber: 'CH.01',
    wingId: 'hall-core-999',
    bayIndex: 0,
    shelfRow: 1,
    title: '第一章 · 张滚滚式 AI 概念基础框架',
    subtitle: '¥999 四章主课卷一（已完稿持续填充 · ¥69 为本卷入门切片）',
    priceLabel: '¥999 全包 · 第1章',
    tierName: '主馆四章核心体系',
    funnelRole: '体系地基 · 与 ¥69 启航课无缝抵扣衔接',
    channelHint: '对标 Shan FIP 主课底层卷',
    spineColor: '#7a4528',
    accentColor: '#e8c47a',
    thickness: 0.32,
    height: 1.28,
    summary:
      '对应 2026-12-29 定版：「999 四章目前第一章已完成，按张滚滚式 AI 技能树框架持续填充」。建立完整的 AI 底层认知、上下文工程与多工具协同基座。',
    nextStepId: 'hall-ch2-midlife',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v1.4.0',
    versionHistory: [],
    lessons: [
      {
        id: 'c1-1',
        title: '1.1 模型能力图谱：推理、写作、多模态与编程黄金分工',
        duration: '38 分钟',
        deliverable: '多模型选型矩阵',
        video: {
          vodAssetId: 'vod_yojo_ch1_01',
          duration: '38:10',
          cdnSignedTtlMin: 15,
          allowDownload: false,
          watermarkEnabled: true,
          chapters: [
            { time: '00:00', label: '大模型能力象限全景' },
            { time: '14:20', label: '传统职场任务如何匹配最稳模型' },
            { time: '27:45', label: '搭建低成本稳定调用矩阵' },
          ],
          subtitleSummary: '付费视频走短期签名流，配套多模型选型 PDF 清单。',
        },
        files: [{ name: '2026多模型选型对照表.pdf', size: '1.9 MB', type: 'PDF' }],
      },
      {
        id: 'c1-2',
        title: '1.2 上下文工程：把多年行业规范写成 System Prompt',
        duration: '图文 + Prompt · 25 分钟',
        deliverable: '个人专业上下文母版',
        articleMarkdown:
          '高质量输出 90% 取决于你喂给 AI 的专业上下文。本节无视频，直接提供三层行业上下文结构模板与实操案例。',
        prompts: [
          {
            label: 'YOJO 专业经验上下文母版',
            content:
              '你是我的行业经验蒸馏搭档。以下是我的 3 份过往真实项目复盘：【粘贴内容】。请提炼我做决策时的 5 条隐性原则，并改写成可复用的标准审核清单。',
          },
        ],
      },
    ],
  },
  {
    id: 'hall-ch2-midlife',
    callNumber: 'CH.02',
    wingId: 'hall-core-999',
    bayIndex: 1,
    shelfRow: 1,
    title: '第二章 · 中年职场人学 AI 与经验提取',
    subtitle: '¥999 四章主课卷二 · 承接 ¥59 诊断 · 可与第三章打包',
    priceLabel: '¥999 全包 · 第2章',
    tierName: '主馆四章核心体系',
    funnelRole: '传统职业者核心跃迁 · 把脑中经验变可调用系统',
    channelHint: 'A04 与 A01 均可承接 · 卡通动画 + 网站 HTML 交付',
    spineColor: '#8d532c',
    accentColor: '#eccb82',
    thickness: 0.34,
    height: 1.28,
    summary:
      '对应 2026-12-29 定版：「第二章 职场人学 AI 提取经验（2027 持续撰写，卡通+网站互动形式交付）」。把多年职场经验拆解为 SOP、知识库与可复用 AI Skill，承接 59 诊断与第一套蒸馏系统。',
    nextStepId: 'core-ch3-design',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v1.2.0',
    versionHistory: [],
    lessons: [
      {
        id: 'c2-1',
        title: '2.1 隐性经验萃取术：从“只可意会”到“AI 可执行流程”',
        duration: '纯 HTML 互动 · 25 分钟',
        deliverable: '个人核心经验拆解图',
        htmlPackage: {
          packageVersion: 'pkg-ch2-v1.2.0',
          entryTitle: '职场经验蒸馏自检沙盒',
          sandboxCode: HTML_SANDBOX_TEMPLATES.promptMatrixInteractive,
          completionEventKey: 'YOJO_HTML_LESSON_COMPLETE',
        },
        files: [{ name: '中年职场人经验提取SOP模板.xlsx', size: '310 KB', type: '模板' }],
      },
      {
        id: 'c2-2',
        title: '2.2 零碎时间搭建个人 AI 工作流与 Codex 小工具',
        duration: '视频 + HTML · 45 分钟',
        deliverable: '1 套可运行个人提效流水线',
        video: {
          vodAssetId: 'vod_yojo_ch2_02',
          duration: '45:00',
          cdnSignedTtlMin: 15,
          allowDownload: false,
          watermarkEnabled: true,
          chapters: [
            { time: '00:00', label: '每天 45 分钟零碎时间工作流拆解' },
            { time: '18:20', label: '把重复调研与方案写作封装成工具' },
            { time: '33:10', label: '上线你的个人展示页与交付载体' },
          ],
          subtitleSummary: '全流程演示如何把职场老本行转化为轻量化 AI 工具。',
        },
        htmlPackage: {
          packageVersion: 'pkg-ch2-v1.2.1',
          entryTitle: '个人业务定位 HTML 沙盒',
          sandboxCode: HTML_SANDBOX_TEMPLATES.htmlCardBuilder,
          completionEventKey: 'YOJO_HTML_LESSON_COMPLETE',
        },
      },
    ],
  },
  {
    id: 'core-ch3-design',
    callNumber: 'CH.03',
    wingId: 'hall-core-999',
    bayIndex: 2,
    shelfRow: 1,
    title: '第三章 · 设计师为什么学 AI（可单拆）',
    subtitle: 'A01 真人口播《建筑师转型AI日记》承接 · 可单独卖或搭二章',
    priceLabel: '¥999 含 / 支持单拆',
    tierName: '主馆四章核心体系',
    funnelRole: 'A01 转型口播专属承接 · 可独立售卖或打包二章',
    channelHint: 'A01 专辑《建筑师转型 AI 日记 / AI 成长手记》直通',
    spineColor: '#5c4338',
    accentColor: '#e5be78',
    thickness: 0.32,
    height: 1.28,
    summary:
      '对应 2026-12-29 定版：「A01 专辑建筑师转型 AI 日记真人口播承接 999 第三章；第三章可抽出单独卖，也可连第二章打包卖，交付采用张滚滚式卡通 + 网站 HTML 互动形式」。',
    nextStepId: 'core-ch4-opc',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v1.1.0',
    versionHistory: [],
    lessons: [
      {
        id: 'c3-1',
        title: '3.1 设计师的两条路：左手 AI+设计提速主业，右手经验转型成生意',
        duration: '视频 + Prompt · 40 分钟',
        deliverable: '设计师个人 AI 转型定位画布',
        video: {
          vodAssetId: 'vod_yojo_ch3_01',
          duration: '40:12',
          cdnSignedTtlMin: 15,
          allowDownload: false,
          watermarkEnabled: true,
          chapters: [
            { time: '00:00', label: '建筑师 20 年经验为什么不会轻易被 AI 淘汰' },
            { time: '15:30', label: '左手效率：审美标准驱动 AI 出图与交互' },
            { time: '29:00', label: '右手转型：把审美与项目经验封装成数字产品' },
          ],
          subtitleSummary: '衔接 A01 真人口播与建筑 AI 可视化工作台。',
        },
        prompts: [
          {
            label: '设计师克制高定视觉精修 Prompt',
            content:
              '请重构当前页面视觉：去除多余胶囊标签与廉价渐变，采用 60% 暖中性石材/木色底 + 30% 结构层 + 10% 香槟金主色，保持建筑级克制留白。',
          },
        ],
      },
    ],
  },
  {
    id: 'core-ch4-opc',
    callNumber: 'CH.04',
    wingId: 'hall-core-999',
    bayIndex: 3,
    shelfRow: 1,
    title: '第四章 · 产品化 / IP 化 / OPC 商业闭环',
    subtitle: '仅限 ¥999 全包（不单独拆卖）· 内容变现与留人闭环',
    priceLabel: '¥999 全包专属（不单卖）',
    tierName: '主馆四章核心体系',
    funnelRole: '全套终极闭环 · 拿完 Skill 后如何走通内容资产与商业化',
    channelHint: '仅随 999 四章全包解锁，第四章不单独售卖',
    spineColor: '#6b3328',
    accentColor: '#eccb82',
    thickness: 0.34,
    height: 1.3,
    summary:
      '对应 2026-12-29 定版：「第四章 产品化/IP化/OPC 商业运作，单独卖无意义，仅限 999 全包解锁」。解决学员做完 Skill 后的留存与变现难题，完整拆解触点串联、货架设计与内容资产复利。',
    nextStepId: 'sys-project-q',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v1.0.0',
    versionHistory: [],
    lessons: [
      {
        id: 'c4-1',
        title: '4.1 触点串联商业闭环：从前端帖子、免费群到四处菜单的完整运作',
        duration: '50 分钟',
        deliverable: '个人 OPC 产品货架与四处菜单SOP',
        video: {
          vodAssetId: 'vod_yojo_ch4_01',
          duration: '49:40',
          cdnSignedTtlMin: 15,
          allowDownload: false,
          watermarkEnabled: true,
          chapters: [
            { time: '00:00', label: '为什么不能学完工具就停在原地' },
            { time: '16:45', label: 'Shan 骨架 + Brui 慢信任货架的融合打法' },
            { time: '34:10', label: '从免费福利、69 入门到 999 与 3288 陪跑的留存逻辑' },
          ],
          subtitleSummary: '以 YojoAicademy 自身实战架构为活教材深度拆解。',
        },
        files: [{ name: 'OPC触点串联与货架测算表.xlsx', size: '245 KB', type: '测算表' }],
        homeworkPrompt: '画出你的「前端两类内容 → 统一 CTA → 免费承接 → 四处菜单 → 后端货架」闭环图。',
      },
    ],
  },

  // ================= WEST WING: ¥3288 陪跑营 & A01 设计师独立专柜 =================
  {
    id: 'vault-3288-cohort',
    callNumber: 'V-3288',
    wingId: 'vault-flagship',
    bayIndex: 0,
    shelfRow: 1,
    title: '¥3,288 经验蒸馏与变现陪跑营',
    subtitle: '¥59 诊断核心承接 · 陪跑落地 Skill 与内容资产',
    priceLabel: '¥3,288 陪跑',
    tierName: '西翼陪跑与 A01 专柜',
    funnelRole: '59 诊断后端转化 · 贴身陪跑出成果',
    channelHint: '59 诊断 / 199 一对一深度筛选后进入',
    spineColor: '#612529',
    accentColor: '#f0cd80',
    thickness: 0.34,
    height: 1.32,
    summary:
      '对应 2026-12-29 定版：「59 诊断背后目的是陪跑；另有 3288 陪跑业务」。解决“知道方法但自己落地卡壳”的问题，手把手陪跑完成个人经验蒸馏、首套工具封装与自媒体内容冷启动。',
    nextStepId: 'sys-distillation',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v1.0.0',
    versionHistory: [],
    lessons: [
      {
        id: 'v3288-1',
        title: '阶段一：59 诊断复盘与个人经验蒸馏立项',
        duration: '第 1-2 周 · 陪跑',
        deliverable: '导师评审通过的经验蒸馏蓝图',
        articleMarkdown:
          '一对一拆解你的行业经验，锁定最小可交付的 AI Skill 或轻量化服务形态，每周作业评审推进落地。',
        files: [{ name: '3288陪跑营里程碑手册.pdf', size: '2.9 MB', type: '手册' }],
        homeworkPrompt: '提交你的陪跑立项书与首批 5 篇经验蒸馏内容选题。',
      },
    ],
  },
  {
    id: 'vault-a01-shelf',
    callNumber: 'A01',
    wingId: 'vault-flagship',
    bayIndex: 1,
    shelfRow: 1,
    title: 'A01 设计师独立货架（99 / 399 / 599）',
    subtitle: '99 mini · 399 Vol.9 Ultra · 599 AR77 · 建筑 AI 可视化工作台',
    priceLabel: '¥99 · ¥399 · ¥599',
    tierName: 'A01 设计师独立专柜',
    funnelRole: '独立完整产品线 · 与 A04 普通人货架严格隔离',
    channelHint: 'A01 账号专属承接（不混入 A04 职场人货架）',
    spineColor: '#4c1e24',
    accentColor: '#f4d58d',
    thickness: 0.36,
    height: 1.36,
    summary:
      '对应 2026-12-29 账号归属更正：「99 mini、399 Vol.9 Ultra、599 AR77 全部属于 A01，不属于 A04 承接；后续推出建筑 AI 可视化工作台」。左手 AI+设计提速主业，右手通过真人口播承接 999 第三章设计师转型课。',
    nextStepId: 'core-ch3-design',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v2.0.0',
    versionHistory: [],
    lessons: [
      {
        id: 'a01-1',
        title: 'A01 完整货架索引：99 mini → 399 Vol.9 Ultra → 599 AR77 → 可视化工作台',
        duration: '设计师专属线',
        deliverable: '建筑与空间设计师 AI 提效工具全集',
        articleMarkdown:
          'A01 已形成完整成熟的产品阶梯：¥99 mini 轻体验 → ¥399 Vol.9 Ultra 核心设计包 → ¥599 AR77 完整工作流，后续拓展建筑 AI 可视化工作台（卖可运行代码与工具）。',
        files: [
          { name: 'A01_设计师福利与产品全目录.pdf', size: '3.4 MB', type: '设计师专版' },
        ],
      },
    ],
  },

  // ================= SYSTEM GALLERY: 第一套 蒸馏工作(内) & 第二套 蒸馏表达 Q计划(外) =================
  {
    id: 'sys-distillation',
    callNumber: 'SYS-01',
    wingId: 'gallery-system',
    bayIndex: 0,
    shelfRow: 0,
    title: '第一套 · 蒸馏工作（个人 AI 工作库）',
    subtitle: '把多年专业经验蒸馏成 Skill（产品化打磨中 · 留影子）',
    priceLabel: '系统一 · 产品化中',
    tierName: '双蒸馏系统馆',
    funnelRole: '第一步服务 · 对标 Brui 个人 AI 工作库',
    channelHint: '承接 59 诊断后的系统级交付（待打磨定型）',
    spineColor: '#483b5c',
    accentColor: '#e6c580',
    thickness: 0.3,
    height: 1.24,
    summary:
      '对应 2026-12-29 坦诚留影子记录：「蒸馏工作 = 把多年经验蒸馏成 AI 可调用 Skill（第一步服务）」。目前方法论已在小宙脑中跑通，正在铺开沉淀为面向中年职场人的标准化交付系统；拿完 Skill 后通过 999 书与 Q 计划继续承接内容变现。',
    nextStepId: 'sys-project-q',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v0.9.0',
    versionHistory: [],
    lessons: [
      {
        id: 'sin-1',
        title: '01. 个人 AI 工作库蓝图：经验捕获 → Skill 封装 → 工作台调用',
        duration: '系统原型 · 持续打磨',
        deliverable: '个人专业经验 Skill 模板骨架',
        articleMarkdown:
          '标注状态【留影子·产品化推进中】：重点解决第一位中年传统职业者付费蒸馏时，能拿到开箱即用的个人 AI 工作库交付物。',
        files: [{ name: '蒸馏工作_个人AI工作库原型框架.zip', size: '1.1 MB', type: '原型框架' }],
      },
    ],
  },
  {
    id: 'sys-project-q',
    callNumber: 'SYS-Q',
    wingId: 'gallery-system',
    bayIndex: 1,
    shelfRow: 0,
    title: '第二套 · 蒸馏表达（Q 计划 2.0）',
    subtitle: '内容 AI 生产系统 · 教做自媒体账号与内容资产复利',
    priceLabel: 'Q 计划 2.0',
    tierName: '双蒸馏系统馆',
    funnelRole: '第二步留存与放大 · 对标 Brui 内容 AI 生产系统',
    channelHint: '蒸馏完 Skill 后，用 Q 计划跑通自媒体表达与获客',
    spineColor: '#373e5c',
    accentColor: '#edd08c',
    thickness: 0.3,
    height: 1.24,
    summary:
      '对应 2026-12-29 确认：「第二套内容 AI 生产系统 = Q 计划 / Q 计划 2.0（蒸馏表达）」。解决“蒸馏出 Skill 后怎么做成自媒体内容资产”的核心命题，与「蒸馏工作」构成小宙最稳的双核心系统货架（舍弃不贴合客户的第三套品牌出海系统）。',
    accessPolicy: 'paid',
    publishStatus: 'published',
    currentVersion: 'v2.0.0',
    versionHistory: [],
    lessons: [
      {
        id: 'sq-1',
        title: '01. Q 计划 2.0：把零碎时间变成持续增长的行业内容资产',
        duration: '系统模块',
        deliverable: '小红书 / 公众号合规内容生产线',
        articleMarkdown:
          '手把手搭建合规表达词库（用“经验蒸馏 / 第二曲线 / 内容资产”替代违规词），跑通图文资讯 + 概念动画 + 触点串联的稳定账号生产流。',
      },
    ],
  },
];

export const INITIAL_BOOKS: CourseBook[] = RAW_BOOKS.map((book) => ({
  ...book,
  versionHistory: [
    makeSnapshot('v1.0.0', '2026-12-20 10:00', '小宙老师', '初始架构版本归档', {
      title: book.title,
      subtitle: book.subtitle,
      priceLabel: book.priceLabel,
      accessPolicy: book.accessPolicy,
      lessons: book.lessons,
    }),
    ...(book.currentVersion !== 'v1.0.0'
      ? [
          makeSnapshot(
            book.currentVersion,
            '2026-12-29 12:30',
            '小宙 × Ember',
            '按 2026-12-29 触点串联定版更新定位、货架边界与课节结构',
            {
              title: book.title,
              subtitle: book.subtitle,
              priceLabel: book.priceLabel,
              accessPolicy: book.accessPolicy,
              lessons: book.lessons,
            },
          ),
        ]
      : []),
  ],
}));

export const FUNNEL_STEPS = [
  {
    step: '01',
    stage: '前端流量（A04 / B01）',
    title: 'AI 资讯 + AI 概念动画 → 统一 CTA「AI学习」',
    metric: '小红书群留人 → 微信免费群',
    wingId: 'atrium-free' as LibraryWingId,
    bookId: 'free-funnel-cta',
    summary:
      '小红书群不放飞书不喊微信只发福利预告；进微信免费群领职场人版飞书文档 + yojo.yingmind.com，无 Skool。',
  },
  {
    step: '02',
    stage: '免费试吃 → 低门槛破冰',
    title: '三节免费课 → ¥69 技能树 + FL88 加课',
    metric: 'Free 3节 → ¥69 · FL88',
    wingId: 'wing-entry-69' as LibraryWingId,
    bookId: 'entry-69-skilltree',
    summary:
      '网站解锁 Part 1 两集 + Part 2 第一节免费课，满意后 ¥69 解锁完整张滚滚式原创技能树入门切片。',
  },
  {
    step: '03',
    stage: '四处菜单露 · 诊断分流',
    title: '¥59 经验诊断 · ¥199×1H 一对一咨询',
    metric: '不靠帖子硬卖 · 四处统一菜单',
    wingId: 'wing-entry-69' as LibraryWingId,
    bookId: 'entry-59-diagnosis',
    summary:
      '同一张菜单露出于飞书尾页、微信欢迎语、群公告与免费课结尾，自然筛选高意向职场人。',
  },
  {
    step: '04',
    stage: '后端主课与双蒸馏系统',
    title: '¥999 四章 · ¥3288 陪跑 · 蒸馏工作 & Q计划',
    metric: '¥999 · ¥3288 · 双系统',
    wingId: 'hall-core-999' as LibraryWingId,
    bookId: 'core-ch1-ai',
    summary:
      '999 四章（第3章 A01 可单拆，第4章 OPC 仅全包）+ 3288 陪跑 + 对内蒸馏工作 / 对外 Q 计划 2.0。',
  },
];

export const TOUCHPOINT_MENU_SLOTS = [
  {
    slot: '触点 01 · 飞书文档尾页',
    role: '领完普通人版 AI 学习飞书后的自然转化',
    copy: '附统一服务菜单：网站免费解锁 3 节试听 → ¥69 技能树入门 → ¥59 经验蒸馏诊断 → ¥199×1H 一对一。',
  },
  {
    slot: '触点 02 · 微信好友欢迎语（改版定案）',
    role: '讲清免费群给什么、付费给什么、为何进群',
    copy: '你好我是小宙 Jayden（20年建筑师 / 专业经验蒸馏师）。拉你进免费微信群领职场人版 AI 学习飞书 + 指令大全持续更新；网站 yojo.yingmind.com 解锁 3 节免费课，满意 ¥69 解锁完整课，需要梳理方向可约 ¥59 诊断或 ¥199 一对一。',
  },
  {
    slot: '触点 03 · 微信免费群公告',
    role: '承接新旧群成员，按「AI学习」新定位梳理不直接清人',
    copy: '群内固定置顶：1）职场人版飞书手册 2）yojo.yingmind.com 三节免费课 3）群专属更新指令库 4）统一服务菜单（69 / 59 / 199 / 999）。',
  },
  {
    slot: '触点 04 · 三节免费课结尾页',
    role: '学完试听课热启动升级 ¥69 或预约 ¥59 诊断',
    copy: 'Part 1×2 + Part 2×1 试听完成 → 一键直通 ¥69 完整技能树切片，或提交作业预约 ¥59 职场经验诊断。',
  },
];

export const ACCOUNT_MATRIX_RULES = [
  {
    account: 'A04（主攻中年传统职业者）',
    audience: '25–45 岁有技术、有经验的上班族与自由职业者（9 成传统职业者 + 1 成设计师作 360 行示例）',
    content: '只做两类不贪多：图文 AI 资讯（Shan 完整步骤/指令可抄）+ 视频 AI 概念动画（Brui 方法论切片）',
    shelf: '统一 CTA「AI学习」→ 微信免费群 → 3 节免费课 → ¥69 技能树 → FL88 → ¥59 诊断 / ¥199 咨询 → ¥999 / ¥3288 / 蒸馏工作 & Q计划',
    boundary: '不带设计师工具课；AR77 只作人物例证不上货架；小红书合规不说创业赚钱，说经验蒸馏与第二曲线。',
  },
  {
    account: 'A01（设计师独立产品线）',
    audience: '建筑 / 空间 / 视觉设计师群体（左手 AI+设计提速主业，右手观察设计师转型成生意）',
    content: '真人口播专辑《建筑师转型 AI 日记 / AI 成长手记》+ 建筑设计 AI 实战演示',
    shelf: '独立完整货架：¥99 mini · ¥399 Vol.9 Ultra · ¥599 AR77 · 建筑 AI 可视化工作台；口播承接 ¥999 第三章（可单拆或搭二章）',
    boundary: '与 A04 严格区分福利包与产品归属，自动回复同步接上免费福利 + 设计师专属福利。',
  },
];

export const SERVER_ARCHITECTURE_LAYERS = [
  {
    id: 'app-server',
    layer: '01. 学习中心应用服务器（轻量高并发）',
    role: '只管业务逻辑，不扛大媒体流量',
    accent: '#d4a359',
    responsibilities: [
      '学员账号登录、设备风控与学习中心权限中心（yojo.yingmind.com）',
      '课程目录、模块课节编排与 3D 图书馆书架映射',
      '卡密兑换（体验卡 / 69 / 999 / A01 专柜解锁码）与有效期校验',
      '学习进度同步、HTML 沙盒完成回传与 59 诊断 / 作业批改记录',
    ],
  },
  {
    id: 'vod-cdn',
    layer: '02. 对象存储 + 视频点播服务 + CDN 分发',
    role: '视频与应用服务器彻底分离',
    accent: '#5b82a6',
    responsibilities: [
      '音视频直传对象存储与转码点播（HLS 分片流），不占应用服务器带宽',
      '付费视频统一由后端签发短期签名播放地址（默认 15 分钟失效）',
      '体验卡 / 三节试听权限强制禁用下载，并叠加动态账号水印防录屏泄露',
      '纯 HTML 与图文飞书课自动跳过点播请求，零视频成本与零空播放器',
    ],
  },
  {
    id: 'html-sandbox',
    layer: '03. HTML 独立版本包 + 沙盒隔离容器',
    role: '支撑张滚滚式原创互动讲义与版本回滚',
    accent: '#6da38d',
    responsibilities: [
      '每节 HTML 互动讲义打包为独立版本号（如 pkg-69-v2.2.0）存入静态 CDN',
      '在隔离 iframe sandbox 容器内运行，保护主站账号与卡密安全',
      '支持标准 postMessage 协议，学员完成跟练自动回传完成状态与分数',
      '小宙老师后台随时发新版本，出现兼容问题可秒级回滚至上一稳定包',
    ],
  },
];

export const PUBLISHING_WORKFLOW_STEPS = [
  { step: '01', label: '建课定档', detail: '设定书名、编号、归属 A04 或 A01 3D 馆区书架' },
  { step: '02', label: '自由编排课节', detail: '按需勾选视频 / HTML / 图文 / Prompt / 文件 / 作业' },
  { step: '03', label: '托管媒体与包', detail: '视频直传点播 CDN，HTML 上传独立版本包' },
  { step: '04', label: '配置解锁权限', detail: '公开免费 / 体验卡（防下载水印）/ 付费签名播放' },
  { step: '05', label: '手机预览质检', detail: '375px 手机视口实测无空播放器与水印展示' },
  { step: '06', label: '上架状态管控', detail: '支持草稿、定时发布、已上架、隐藏与下架' },
  { step: '07', label: '版本更新回滚', detail: '保留历史版本快照，小宙老师无需改代码一键回滚' },
];
