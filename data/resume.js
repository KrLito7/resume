/* ============================================================================
   简历内容 —— 要改的东西全在这一个文件里。
   改完刷新页面就行，不需要任何构建步骤。

   约定：字段上写 ph: true 表示「示例占位」，页面里会自动加下划线标出来
        （页脚按钮 或 按键盘 P 键 可以一键高亮所有占位内容）。

   本版内容来源：Obsidian 知识库里的「个人信息资产库.md」（标注【已确认】的条目）
     + 实际交付过的 GitHub 开源项目与自动化工程（memloom / trendlens / phantom-jam / resume /
       大肥鱼 QQ 机器人 / 社媒自动化 / 习惯打卡 / 代码直出科普短片）。
   还没有的东西一律标 ph: true，不编。
   ========================================================================== */

window.RESUME = {
  meta: {
    title: '尉城源 · AI 应用开发与工具链工程实践',
    description:
      '尉城源的个人主页与技术简历：宁波大学 2026 级本科在读，专注 AI 应用开发、Python 工具链与 Web 自动化工程，寻求技术实习与合作。'
  },

  profile: {
    name: '尉城源',
    latin: 'WEI  CHENGYUAN',
    role: '宁波大学 · 2026 级本科 · AI 应用与工程实践',
    tagline: '把 AI 从「会聊天」用到「能干活」—— 环境自己配，工具自己写，结果用测试和实跑验证。',
    status: '开放 AI 应用 / Python / 全栈实习',
    avatar: 'W', // 头像里显示的字；中文首字在这个渐变块里太糊，用拼音首字母
    contacts: [
      { icon: 'gh',   label: 'GitHub', value: 'github.com/KrLito7', href: 'https://github.com/KrLito7' },
      { icon: 'mail', label: '邮箱',   value: '2305792795@qq.com', href: 'mailto:2305792795@qq.com' },
      { icon: 'link', label: '抖音', value: '@晨雨安', href: 'https://www.douyin.com/user/MS4wLjABAAAAEExWmjHUMHrEsZ2ouTjaChdMiBiREBxl8q2dtS0IhbPEIQg-8EV-gntBHmfDCYq2' },
      { icon: 'pin',  label: '所在地', value: '中国 · 浙江宁波', href: null }
    ]
  },

  // 首屏四个数字 —— 全部来自本地与仓库实测，没有估的
  stats: [
    { value: '4',   label: 'GitHub 公开工程', note: 'CLI / FastAPI 全栈 / 物理仿真' },
    { value: '103', label: '自动化测试全绿',  note: 'memloom 89 + trendlens 14' },
    { value: '279', label: 'AI 会话知识索引', note: 'Obsidian 自动化日更' },
    { value: '11',  label: '支代码直出短片',  note: '抖音 @晨雨安 · 获赞 706' }
  ],

  about: [
    '我是尉城源，宁波大学材料科学与化学工程学院 2026 级本科生。职业方向明确为技术实习与软件工程就业，主攻 AI 应用开发、Python 工具链与全栈工程。',
    '坚持「先预测、再实跑、用自动化验证兜底」：从 C 语言 14/14 笔算对照，到为开源 CLI 与 FastAPI 全栈项目编写 103 项自动化测试、发布预检闸门，再用无头 Chromium / Edge（CDP）验收页面与 PDF 导出。',
    '不止步于对话式使用 AI，而是自建 API 中转、MCP 协议、SSE 实时流后端与定时自动化管线，把 AI 嵌入编码工作流、知识图谱、开源架构分析与音视频渲染链路。'
  ],

  skills: [
    {
      group: 'Python 与 C 编程',
      items: [
        { name: 'Python 工程与全栈（CLI / FastAPI / SQLite / pytest）', level: 80 },
        { name: 'C 语言基础与 OJ 独立手写调试（gcc）', level: 65 },
        { name: 'Git / GitHub 工作流（Tag / CI / Pages）', level: 76 },
        { name: '数据结构与算法（持续刷题补强中）', level: 52 }
      ]
    },
    {
      group: 'AI 应用与自动化',
      items: [
        { name: '多 Agent 工具链（Claude Code / Codex / DSH）', level: 82 },
        { name: 'MCP 协议集成与对话代理开发', level: 75 },
        { name: 'Obsidian 知识图谱自动化与增量索引', level: 80 },
        { name: '结构化拆解与输出实跑核验', level: 84 }
      ]
    },
    {
      group: 'Web 与渲染工程',
      items: [
        { name: 'HTML / CSS / 原生 JS（双主题 / SSE / A4 打印）', level: 78 },
        { name: 'Node.js + Playwright / CDP 无头浏览器验收', level: 76 },
        { name: '代码驱动音视频渲染（Canvas / ffmpeg）', level: 74 },
        { name: '微信小程序开发与审核上线流程', level: 60 }
      ]
    },
    {
      group: '系统与工程排障',
      items: [
        { name: 'Windows 脚本封装与计划任务无人值守', level: 75 },
        { name: '编码与跨环境排障（CRLF / GBK / 沙箱）', level: 78 },
        { name: '英文技术文档与源码阅读（备考四级）', level: 58 },
        { name: '踩坑复盘沉淀与可复用检查表建设', level: 84 }
      ]
    }
  ],

  experience: [
    {
      time: '2026.10 — 至今',
      title: 'AI 应用与开发者工具链实践（个人 · 独立主导）',
      org: '独立项目交付 · 宁波',
      summary: '主导选题规划、架构约束、测试验收与发布上线，与多 Agent 结对交付。',
      points: [
        '自建多模型 / 多 Agent 本地开发环境（中转、终端与定时任务），累计沉淀 279 会话索引。',
        '公开交付 memloom、trendlens、phantom-jam、resume-site，建立「单测 + 预检 + CDP 验收」规范。',
        '落地微信转发助手、QQ 机器人、社媒只读巡检，能在受限沙箱与编码冲突下定位根因。',
        'C 语言手写编译与 NBU OJ 刷题坚持独立跑通，把常见报错模式沉淀为可检索踩坑卡片。'
      ]
    }
  ],

  projects: [
    {
      name: 'memloom',
      subtitle: 'Obsidian 记忆库 + Web 检索台',
      tags: ['Python', '开源 CLI', '零依赖', 'Obsidian'],
      desc: '将 DSH / Claude Code / Codex / Antigravity 会话构建为可检索双链 Obsidian 库与本地 Web 检索台，负责架构设计与测试发布。',
      points: [
        '纯 Python 3.9+ 标准库实现（零依赖），默认确定性规则抽取，并支持可选 --enrich 主题摘要增强。',
        '内置 memloom serve 只读 Web 检索台（全文搜索、活跃分布与双链跳转）；实测 176 会话 → 260 页。',
        '89 项单测全绿 + 7 道发布预检闸门（防路径泄漏 / 编码 / 幂等）+ GitHub Actions CI。'
      ],
      metric: 'v0.2.0 · 89 项单测全绿 · 内置 Web 台',
      link: { label: 'GitHub', href: 'https://github.com/KrLito7/memloom' }
    },
    {
      name: 'trendlens',
      subtitle: 'GitHub Trending AI 架构雷达（FastAPI · 在线版）',
      tags: ['FastAPI', 'SQLite', 'SSE', 'Docker 模板'],
      desc: '在线开源趋势分析工作台：支持 Trending 抓取分类、任意仓库异步拆解、SSE 实时推流与多用户隔离的 Markdown 精读笔记库。',
      points: [
        'FastAPI + SQLite（WAL）+ PBKDF2/HMAC 鉴权；支持 OpenAI 兼容网关四维架构分析与规则兜底。',
        'SSE 实时流 + 零 CDN 双主题 SPA；已上线 GitHub Pages 与 HF Space 交互版，14 项 pytest 全绿。'
      ],
      metric: 'Live Demo · 14 项 pytest 全绿',
      link: { label: '在线试玩', href: 'https://krlito7.github.io/trendlens/' }
    },
    {
      name: 'phantom-jam',
      subtitle: '幽灵堵车模拟器 + 渲染工程',
      tags: ['JavaScript', 'Node.js', 'Playwright', 'ffmpeg'],
      desc: '复现 Bando OVM / Sugiyama / Stern 交通流实验的零依赖在线模拟器，配套代码驱动 60fps 科普视频管线。',
      points: [
        '单文件交互网页（index.html）支持车流密度/灵敏度调参、刹车扰动与「海绵车」消波验证。',
        'video-project/ 实现 Node.js + playwright-core 4 路并行 60fps 渲染、TTS 对齐与 ffmpeg 合流。'
      ],
      metric: 'v1.0.0 · 在线交互 + 60fps 代码渲染',
      link: { label: '在线试玩', href: 'https://krlito7.github.io/phantom-jam/' }
    },
    {
      name: '大肥鱼 QQ Bot',
      subtitle: 'OneBot + MCP 对话代理',
      tags: ['Node.js', 'MCP', 'OneBot', '守护进程'],
      desc: '基于 qq-bridge + OneBot + MCP 的长期在线代理，支持读未读、引用回复、语音表情与语境插话。',
      points: [
        '30 秒定时巡检 + 会话超限自动重置（400 错误自愈），长期无人值守在线。',
        '沉淀编码、限流、沙箱权限与计费预扣等运行时排障卡片。'
      ],
      metric: '无人值守 · 故障自愈'
    },
    {
      name: '社媒自动化与科普动画',
      subtitle: '抖音 @晨雨安 · 无头采集与成片质检',
      tags: ['CDP', 'Canvas / ffmpeg', 'ffprobe', '风控克制'],
      desc: '围绕 @晨雨安 科普短片（11 支全代码绘制，获赞 706、最高播放 2939）构建渲染质检与评论只读巡检流程。',
      points: [
        '双通道只读与发后回读核实（分享卡片、语音 verified），用 ffprobe、帧差、亮像素占比与 ASR/OCR 质检成片。',
        '从脚本分镜拼图到流量复盘持续迭代节奏字号，兼顾跨工具链路稳定性与防风控策略。'
      ],
      metric: '11 支代码短片 · 量化成片质检',
      link: { label: '抖音主页', href: 'https://www.douyin.com/user/MS4wLjABAAAAEExWmjHUMHrEsZ2ouTjaChdMiBiREBxl8q2dtS0IhbPEIQg-8EV-gntBHmfDCYq2' }
    },
    {
      name: '习惯打卡工具',
      subtitle: '网页版 + 微信小程序上线流',
      tags: ['HTML / CSS', 'JavaScript', '微信小程序', '产品'],
      desc: '独立落地的习惯打卡工具：含连续统计、7 天热力图与进度环，完成本地网页版与微信小程序审核。',
      points: [
        '修复热力图表头错位、移动端 SVG 环溢出与 aspect-ratio 兼容缺陷。',
        '走通小程序注册、真机预览与审核命名合规迭代。'
      ],
      metric: '网页版 + 小程序 · 走通审核流'
    }
  ],

  education: [
    {
      time: '2026.09 — 至今',
      title: '宁波大学 · 化学（本科）',
      org: '材料科学与化学工程学院',
      points: [
        '在修 C 语言、高数、无机化学、英语；以零挂科稳住底盘，课余全部精力投入软件与 AI 工程实践。',
        'C 语言坚持手写编译闭环，NBU OJ 独立通关，第 3 周预测表 14/14 与 gcc 实跑一致。'
      ]
    }
  ],

  roadmap: [
    { when: '求职方向', text: 'AI 应用开发 / Agent 工程实习（Python + JS/TS 全栈优先），Python 后端 / 自动化开发次之' },
    { when: '项目进阶', text: 'trendlens 已上线 GitHub Pages 与 HF Space 交互版；继续完善 memloom 并在安装 Docker 后完成容器实测' },
    { when: '基础与协作', text: '系统补齐数据结构与算法（C / Python 刷题）及网络/OS/数据库基础，向活跃开源项目提交真实 PR' }
  ],

  extras: [
    {
      title: '开源与主页',
      items: [
        'GitHub 主页：github.com/KrLito7（memloom · trendlens · phantom-jam · resume）',
        '工程原则：零不必要依赖 · 确定性优先 · 发布前必过自动化核验'
      ]
    },
    {
      title: '证书 · 语言',
      items: [
        '驾驶证：已取得',
        '语言：中文（母语），英文（可阅读技术文档与源码，CET-4 备考中）'
      ]
    }
  ],

  reading: [
    { label: 'GitHub 主页 · KrLito7', href: 'https://github.com/KrLito7', note: '置顶项目与近期动态' },
    { label: 'memloom 架构与适配器文档', href: 'https://github.com/KrLito7/memloom', note: '增量构建与并查集聚类实现' },
    { label: 'trendlens 源码仓库与全栈 API', href: 'https://github.com/KrLito7/trendlens', note: 'FastAPI + SQLite + SSE（含在线静态体验）' },
    { label: '《C Primer Plus》第 6 版', note: '夯实指针、内存与结构化编程基础' }
  ],

  /* ===== 区块清单：决定页面上按什么顺序、出现哪些块 =====
     想加一个新板块，就在这里加一行（改完刷新页面就出现），例如：

       { id: 'notes',   title: '最近在做的', type: 'list' },
       { id: 'reading', title: '在读 / 在听', type: 'links' },

     type 可选：about（段落）/ skills（技能条）/ timeline（时间线）/
                cards（卡片墙）/ blocks（分组小块）/ list（一行一条，可带日期）/
                links（链接列表）
       · 数据默认取 RESUME[同名 id]；也能用 from 指向别的字段，或用 items 直接写在这里
       · 没写 num 就按顺序自动编号 01、02、03…
       · 没内容的区块会自动隐藏，不会留空壳
     把整段删掉也能跑：会回退到和现在一模一样的默认 6 个区块。 */
  sections: [
    { id: 'about',      title: '概要', type: 'about' },
    { id: 'skills',     title: '技能', type: 'skills', hint: '自评，非绝对' },
    { id: 'experience', title: '经历', type: 'timeline' },
    { id: 'projects',   title: '项目', type: 'cards', count: true },
    { id: 'education',  title: '教育', type: 'timeline' },
    { id: 'roadmap',    title: '求职方向与下一步', type: 'list', hint: '实习导向' },
    { id: 'extras',     title: '其他', type: 'blocks' },
    { id: 'reading',    title: '链接与在读', type: 'links' }
  ],

  footer: {
    note: '本站为纯静态单页，无构建、无第三方依赖、无追踪。',
    year: new Date().getFullYear()
  }
};
