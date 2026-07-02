---
name: personal-homepage-tech-stack
overview: 为个人主页项目确定技术选型，搭建 Vue 3 + Vite 项目基础架构，配置路由、状态管理、移动端适配和 Markdown 文章系统，确保架构具有良好的扩展性。
design:
  architecture:
    framework: vue
  styleKeywords:
    - 简约现代
    - Glassmorphism 玻璃拟态
    - 深色优先
    - 微动效
    - 移动端优先
  fontSystem:
    fontFamily: Inter
    heading:
      size: 36px
      weight: 700
    subheading:
      size: 20px
      weight: 600
    body:
      size: 16px
      weight: 400
  colorSystem:
    primary:
      - "#06b6d4"
      - "#3b82f6"
      - "#6366f1"
    background:
      - "#0f172a"
      - "#1e293b"
      - "#f8fafc"
      - "#ffffff"
    text:
      - "#f1f5f9"
      - "#94a3b8"
      - "#1e293b"
      - "#64748b"
    functional:
      - "#22c55e"
      - "#ef4444"
      - "#f59e0b"
      - "#3b82f6"
todos:
  - id: init-project
    content: 使用 Vite 创建 Vue 3 + TypeScript 项目脚手架，安装 Tailwind CSS、Vue Router、Pinia、markdown-it 依赖
    status: pending
  - id: config-build
    content: 配置 Vite、Tailwind CSS、PostCSS、TypeScript、ESLint、Prettier，确保构建工具链就绪
    status: pending
    dependencies:
      - init-project
  - id: setup-router-store
    content: 搭建 Vue Router 路由表（含懒加载）和 Pinia 主题状态管理 Store
    status: pending
    dependencies:
      - init-project
  - id: create-layout
    content: 实现 App.vue 布局壳、NavBar（响应式汉堡菜单）、Footer、ThemeToggle 主题切换组件
    status: pending
    dependencies:
      - setup-router-store
  - id: create-home
    content: 创建首页 HomeView 及子组件（HeroSection、SkillTags、ContactSection），填充个人介绍示例数据
    status: pending
    dependencies:
      - create-layout
  - id: create-projects
    content: 创建作品展示 ProjectsView 和 ProjectCard 组件，支持下载/外链两种操作
    status: pending
    dependencies:
      - create-layout
  - id: create-blog
    content: 实现文章系统：BlogView 列表页、BlogDetailView 详情页、markdown-it 解析工具、示例 Markdown 文件
    status: pending
    dependencies:
      - create-layout
  - id: mobile-polish
    content: 全面检查移动端响应式表现，优化导航菜单、卡片网格、字号间距的断点适配
    status: pending
    dependencies:
      - create-home
      - create-projects
      - create-blog
---

## 产品概述

一个使用 Vue 3 构建的个人主页，兼具个人品牌展示、作品集陈列与文章日记发布功能。整体风格简约现代，移动端优先适配，构建为纯静态文件后部署至自有云服务器 Nginx。

## 核心功能

- **个人介绍**：头像、简短自我介绍、技能标签、联系方式，支持社交链接
- **作品展示**：程序作品卡片列表，每个作品包含截图/图标、名称、描述、技术栈标签，支持下载文件或跳转外链
- **文章日记**：Markdown 文章列表页 + 详情页，支持分类/时间线浏览，文章以 .md 文件管理，Git 友好
- **主题切换**：深色/浅色模式一键切换，基于 Tailwind CSS dark mode
- **移动端适配**：响应式布局，导航折叠为汉堡菜单，卡片自适应堆叠
- **扩展预留**：模块化目录结构，新增页面只需添加路由和视图组件

## 技术栈

| 类别 | 选型 | 版本 | 说明 |
| --- | --- | --- | --- |
| 框架 | Vue 3 | ^3.5 | Composition API + script setup |
| 语言 | TypeScript | ^5.5 | 类型安全，可维护性强 |
| 构建 | Vite | ^5.4 | 开发服务器秒启，HMR 极快 |
| 路由 | Vue Router | ^4.4 | SPA 路由，支持懒加载 |
| 状态管理 | Pinia | ^2.1 | Vue 3 官方推荐，轻量直观 |
| CSS | Tailwind CSS | ^3.4 | 原子化CSS，响应式内置 |
| Markdown | markdown-it | ^14.1 | 纯 JS 解析器，插件生态成熟 |
| 代码规范 | ESLint + Prettier | - | 保证代码风格一致 |


## 实现方案

### 整体架构

采用 **SPA + 静态数据驱动** 的轻量架构。所有页面内容由本地 TypeScript 数据文件 + Markdown 文章文件提供，不依赖后端 API。Vite 构建后输出纯静态 HTML/CSS/JS 文件，通过 Nginx 托管。

```mermaid
graph TD
    A[Nginx 静态托管] --> B[index.html]
    B --> C[Vue 3 App SPA]
    C --> D[Vue Router 4]
    D --> E[HomeView 个人介绍]
    D --> F[ProjectsView 作品展示]
    D --> G[BlogView 文章列表]
    D --> H[BlogDetailView 文章详情]
    
    subgraph 数据层
        I[profile.ts JSON] --> E
        J[projects.ts JSON] --> F
        K[blog/*.md 文件] --> G
        K --> H
    end
    
    subgraph 共享组件
        L[NavBar]
        M[Footer]
        N[ThemeToggle]
        O[ProjectCard]
    end
    
    E --> L
    F --> L
    G --> L
    H --> L
```

### 路由设计

```
/              → HomeView.vue       (个人介绍，单页)
/projects      → ProjectsView.vue   (作品展示列表)
/blog          → BlogView.vue       (文章列表+分类)
/blog/:slug    → BlogDetailView.vue (文章详情，懒加载)
/*             → NotFoundView.vue   (404页面)
```

### 数据流

- **静态数据**：`/src/data/` 下 TypeScript 文件导出结构化数据，直接 import 使用
- **Markdown 文章**：通过 `import.meta.glob` 在构建时扫描 `/src/data/blog/*.md`，运行时用 markdown-it 解析为 HTML，无需额外插件
- **主题状态**：Pinia store 管理 theme（light/dark），持久化到 localStorage

### 移动端适配策略

- Tailwind CSS `sm/md/lg/xl` 断点控制布局
- 导航栏：`< md` 时折叠为汉堡菜单（`v-show` + 过渡动画）
- 作品卡片：移动端单列 → 平板双列 → 桌面三列
- 文章列表：统一使用流式布局，移动端缩小字号和间距

### 扩展性设计

- 新增内容模块只需：创建 `src/views/XxxView.vue` → 在 `router/index.ts` 注册路由 → 在 NavBar 添加导航项
- 作品数据字段预留 `type`、`downloadUrl`、`externalUrl` 字段，支持多样展示
- 文章支持 frontmatter（标题、日期、分类、摘要），未来可扩展搜索/标签过滤

## 目录结构

```
PersonalHomePage/
├── index.html                     # [NEW] Vite 入口 HTML
├── package.json                   # [NEW] 项目依赖与脚本配置
├── vite.config.ts                 # [NEW] Vite 构建配置
├── tsconfig.json                  # [NEW] TypeScript 配置
├── tsconfig.node.json             # [NEW] Node 端 TS 配置
├── tailwind.config.js             # [NEW] Tailwind CSS 配置
├── postcss.config.js              # [NEW] PostCSS 配置
├── .eslintrc.cjs                  # [NEW] ESLint 配置
├── .prettierrc                    # [NEW] Prettier 配置
├── nginx.conf                     # [NEW] Nginx 部署参考配置
├── public/
│   ├── favicon.ico                # [NEW] 网站图标
│   └── downloads/                 # [NEW] 作品下载文件存放目录
└── src/
    ├── main.ts                    # [NEW] 应用入口，挂载 Router + Pinia
    ├── App.vue                    # [NEW] 根组件，布局壳（NavBar + RouterView + Footer）
    ├── style.css                  # [NEW] Tailwind 指令 + 全局样式变量
    ├── router/
    │   └── index.ts               # [NEW] 路由表，含懒加载配置
    ├── stores/
    │   └── theme.ts               # [NEW] Pinia 主题状态（dark/light + localStorage 持久化）
    ├── types/
    │   └── index.ts               # [NEW] 全局类型定义（Project, BlogMeta 等接口）
    ├── data/
    │   ├── profile.ts             # [NEW] 个人介绍数据（头像、简介、技能、社交链接）
    │   ├── projects.ts            # [NEW] 作品数据数组（名称、描述、截图、技术栈、链接）
    │   └── blog/
    │       └── hello-world.md     # [NEW] 示例文章 Markdown 文件
    ├── utils/
    │   └── markdown.ts            # [NEW] markdown-it 实例 + 文章加载工具函数
    ├── components/
    │   ├── common/
    │   │   ├── NavBar.vue         # [NEW] 顶部导航栏（响应式汉堡菜单）
    │   │   ├── Footer.vue         # [NEW] 底部栏（版权、社交链接）
    │   │   └── ThemeToggle.vue    # [NEW] 深色/浅色切换按钮
    │   ├── home/
    │   │   ├── HeroSection.vue    # [NEW] 首页英雄区（头像 + 简介）
    │   │   ├── SkillTags.vue      # [NEW] 技能标签云
    │   │   └── ContactSection.vue # [NEW] 联系方式区块
    │   ├── project/
    │   │   └── ProjectCard.vue    # [NEW] 作品展示卡片（含下载/外链按钮）
    │   └── blog/
    │       ├── BlogList.vue       # [NEW] 文章列表组件
    │       └── BlogMeta.vue       # [NEW] 文章元信息（日期、分类标签）
    └── views/
        ├── HomeView.vue           # [NEW] 个人介绍页（组合 HeroSection + SkillTags + ContactSection）
        ├── ProjectsView.vue       # [NEW] 作品展示页（ProjectCard 网格）
        ├── BlogView.vue           # [NEW] 文章列表页（BlogList + 分类过滤）
        ├── BlogDetailView.vue     # [NEW] 文章详情页（Markdown 渲染内容）
        └── NotFoundView.vue       # [NEW] 404 页面
```

## 设计风格

采用**简约现代风格**，融合 Glassmorphism 玻璃拟态质感与微动效。整体以深色模式为基础（护眼且突出内容），同时完整支持浅色模式切换。

### 色彩基调

- 深色背景层用深蓝灰渐变（#0f172a → #1e293b），卡片用半透明白色/深灰 + backdrop-blur
- 主强调色选用青蓝渐变（#06b6d4 → #3b82f6），用于标题、链接、按钮、标签高亮
- 浅色模式背景用灰白（#f8fafc），卡片纯白微阴影

### 页面布局

**首页（个人介绍）**：自上而下分为四个区块

- **导航栏**：固定顶部，毛玻璃背景，左侧 Logo/姓名，右侧导航链接，移动端折叠为汉堡图标
- **英雄区**：居中大圆形头像（带发光描边），左右淡入动画，姓名 + 一句话简介，下方两个 CTA 按钮（查看作品 / 阅读文章）
- **技能标签云**：圆角标签排列，悬停时微放大+颜色变化，展示技术栈
- **联系方式区**：图标 + 文本的行式布局，包含邮箱、GitHub 等链接

**作品展示页**：网格布局，每张卡片含项目截图（或渐变占位图）、标题、简介、技术栈标签，底部「查看演示」和「下载」两个操作按钮，悬停卡片轻微上浮+阴影加深

**文章页**：左侧（桌面端）或顶部（移动端）分类/时间线过滤，右侧文章列表卡片，点击进入详情页。详情页为 Markdown 渲染内容 + 顶部文章元信息

### 动效

- 页面切换使用淡入过渡（fade + 轻微位移）
- 卡片悬停上浮 + 阴影变化（transition-all duration-300）
- 主题切换按钮太阳/月亮图标切换 + 旋转动画
- 导航汉堡菜单展开/收起弹簧动画

## 本次无需 Agent Extensions

当前阶段为项目初始化和脚手架搭建，属于纯代码创建任务。现有 Skills 列表（多模态内容生成、pptx、pdf、docx、xlsx、agent-browser、playwright-cli、skill-creator、find-skills）均不适用于 Vue 项目初始化场景，因此不引入扩展。