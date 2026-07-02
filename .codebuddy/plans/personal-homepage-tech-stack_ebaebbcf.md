---
name: personal-homepage-tech-stack
overview: 为个人主页项目确定技术选型，搭建 Vue 3 + Vite 项目基础架构，采用暖色调极简专业风格，配置路由、状态管理、移动端适配和 Markdown 文章系统。
design:
  architecture:
    framework: vue
  styleKeywords:
    - 暖色极简
    - 大面积留白
    - 专业克制
    - 打字机动效
    - 微交互
  fontSystem:
    fontFamily: Inter
    heading:
      size: 36px
      weight: 800
    subheading:
      size: 20px
      weight: 600
    body:
      size: 16px
      weight: 400
  colorSystem:
    primary:
      - "#f59e0b"
      - "#ea580c"
      - "#d97706"
    background:
      - "#fafaf9"
      - "#ffffff"
      - "#1c1917"
      - "#292524"
    text:
      - "#1c1917"
      - "#78716c"
      - "#e7e5e4"
      - "#a8a29e"
    functional:
      - "#ef4444"
      - "#22c55e"
      - "#f59e0b"
      - "#3b82f6"
todos:
  - id: init-project
    content: 使用 Vite 创建 Vue 3 + TypeScript 项目脚手架，安装 Tailwind CSS 3.4、Vue Router 4、Pinia、markdown-it、lucide-vue-next、@fortawesome 全部依赖
    status: completed
  - id: config-build
    content: 配置 Vite、Tailwind（暖色自定义色板）、PostCSS、TypeScript、Prettier，设置 CSS 变量与深色模式 class 策略
    status: completed
    dependencies:
      - init-project
  - id: setup-router-store
    content: 搭建 Vue Router 路由表（懒加载所有页面）和 Pinia 主题 Store（light/dark + localStorage）
    status: completed
    dependencies:
      - init-project
  - id: create-layout
    content: 实现 App.vue 布局壳、NavBar（响应式汉堡菜单 + 滚动分割线）、Footer、ThemeToggle 主题切换（旋转动画）
    status: completed
    dependencies:
      - setup-router-store
  - id: create-home
    content: 创建 HomeView 及子组件 HeroSection（打字机逐字输出动效）、SkillTags（暖色标签云）、ContactSection，填充示例数据
    status: completed
    dependencies:
      - create-layout
  - id: create-projects
    content: 创建 ProjectsView 和 ProjectCard（白卡 + 微阴影 + hover 上浮），支持下载/外链两种操作
    status: completed
    dependencies:
      - create-layout
  - id: create-blog
    content: 实现文章系统：BlogView 列表页、BlogDetailView 详情页、markdown-it 解析工具、示例 Markdown 文件及 frontmatter 解析
    status: completed
    dependencies:
      - create-layout
  - id: mobile-polish
    content: 全面检查移动端响应式：导航汉堡菜单交互、卡片网格断点、字号间距、文章分类横向滚动
    status: completed
    dependencies:
      - create-home
      - create-projects
      - create-blog
---

## 产品概述

一个使用 Vue 3 构建的个人主页，兼具个人品牌展示、作品集陈列与文章日记发布功能。设计风格为暖色极简专业风——大面积留白、暖色点缀、首屏打字机动效、沉稳克制中透出温度。

## 核心功能

- **个人介绍**：首屏打字机逐字输出签名，个人简介，技能标签云，联系方式
- **作品展示**：项目卡片网格，含截图占位、名称、简述、技术栈标签，支持下载和跳转外链两种操作
- **文章日记**：Markdown 文章列表页 + 详情页，.md 文件驱动，Git 友好管理
- **主题切换**：深色/浅色双模式，浅色暖白基调，深色暖灰棕基调
- **移动端适配**：响应式布局，汉堡菜单折叠导航，卡片网格自适应断点
- **扩展预留**：模块化目录，新增页面只需添加路由和视图组件

## 技术栈

| 类别 | 选型 | 说明 |
| --- | --- | --- |
| 框架 | Vue 3 + Composition API + TypeScript | script setup 语法，类型安全 |
| 构建 | Vite 5 | 开发秒启，HMR 极快 |
| 路由 | Vue Router 4 | SPA 路由，懒加载 |
| 状态管理 | Pinia | 轻量，管理主题状态 |
| CSS | Tailwind CSS 3.4 | 原子化，响应式内置 |
| Markdown | markdown-it | 纯 JS 解析，零依赖 |
| 图标 | lucide-vue-next + @fortawesome | 按需 SVG 导入 |


## 实现方案

### 整体架构

SPA + 静态数据驱动。所有内容由本地 TypeScript 数据文件 + Markdown 文章文件提供，Vite 构建输出纯静态文件，Nginx 托管。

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
        I[profile.ts] --> E
        J[projects.ts] --> F
        K[blog/*.md] --> G
        K --> H
    end
```

### 路由设计

```
/              → HomeView.vue       (个人介绍)
/projects      → ProjectsView.vue   (作品展示)
/blog          → BlogView.vue       (文章列表)
/blog/:slug    → BlogDetailView.vue (文章详情)
/*             → NotFoundView.vue   (404)
```

### 数据流

- 静态数据：`/src/data/` 下 TypeScript 文件导出，直接 import 使用
- Markdown 文章：`import.meta.glob` 扫描 `/src/data/blog/*.md`，markdown-it 运行时解析
- 主题状态：Pinia store 管理 theme，持久化 localStorage

### 移动端适配

- Tailwind `sm/md/lg/xl` 断点
- 导航栏 `< md` 折叠为汉堡菜单
- 作品卡片：1列 → 2列 → 3列
- 文章分类：桌面左侧固定 → 移动端顶部横向滚动

### 扩展性

新增模块只需：创建 `views/XxxView.vue` → router 注册 → NavBar 添加导航项。文章支持 frontmatter，可扩展搜索/标签过滤。

## 目录结构

```
PersonalHomePage/
├── index.html                     # [NEW] Vite 入口
├── package.json                   # [NEW] 依赖与脚本
├── vite.config.ts                 # [NEW] Vite 配置
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json  # [NEW] TS 配置
├── tailwind.config.js             # [NEW] Tailwind 配置
├── postcss.config.js              # [NEW] PostCSS 配置
├── .prettierrc                    # [NEW] 格式化配置
├── public/
│   ├── favicon.ico                # [NEW] 网站图标
│   └── downloads/                 # [NEW] 下载文件目录
└── src/
    ├── main.ts                    # [NEW] 入口，挂载 Router + Pinia
    ├── App.vue                    # [NEW] 根组件，布局壳
    ├── style.css                  # [NEW] Tailwind 指令 + CSS 变量 + 动画
    ├── router/index.ts            # [NEW] 路由表，懒加载
    ├── stores/theme.ts            # [NEW] Pinia 主题 Store
    ├── types/index.ts             # [NEW] 全局类型定义
    ├── data/
    │   ├── profile.ts             # [NEW] 个人介绍数据
    │   ├── projects.ts            # [NEW] 作品数据
    │   └── blog/hello-world.md    # [NEW] 示例文章
    ├── utils/markdown.ts          # [NEW] markdown-it 实例 + 文章加载
    ├── components/
    │   ├── common/
    │   │   ├── NavBar.vue         # [NEW] 响应式导航栏
    │   │   ├── Footer.vue         # [NEW] 底部栏
    │   │   └── ThemeToggle.vue    # [NEW] 主题切换按钮
    │   ├── home/
    │   │   ├── HeroSection.vue    # [NEW] 英雄区 + 打字机动效
    │   │   ├── SkillTags.vue      # [NEW] 技能标签云
    │   │   └── ContactSection.vue # [NEW] 联系方式
    │   ├── project/
    │   │   └── ProjectCard.vue    # [NEW] 作品卡片
    │   └── blog/
    │       ├── BlogList.vue       # [NEW] 文章列表
    │       └── BlogMeta.vue       # [NEW] 文章元信息
    └── views/
        ├── HomeView.vue           # [NEW] 首页
        ├── ProjectsView.vue       # [NEW] 作品页
        ├── BlogView.vue           # [NEW] 文章列表页
        ├── BlogDetailView.vue     # [NEW] 文章详情页
        └── NotFoundView.vue       # [NEW] 404 页
```

## 设计风格

暖色极简专业风格。大面积留白为基调，暖色系作为点缀强调，整体像一篇排版精美的杂志文章。沉稳克制中透出温度与亲和力。

### 色彩基调

浅色模式以暖白（#fafaf9）为全局底色，卡片纯白（#ffffff）微阴影（shadow-sm），正文近黑（#1c1917），次级文字暖灰（#78716c）。深色模式底色转为暖深棕（#1c1917），卡片暖灰棕（#292524），正文暖白（#e7e5e4）。主强调色统一使用琥珀-橘渐变系（#f59e0b → #ea580c），用于链接、按钮、标签、装饰元素和光标。辅助强调色暖红（#ef4444）用于高亮标记。边框与分割线在浅色下为 #e7e5e4，深色下为 #44403c。

### 页面布局

首页自上而下四个区块，每区块间充足留白（py-24 ~ py-32）。导航栏固定顶部，浅色纯白半透明 + 极细底部分割线，左侧姓名，右侧导航链接 + 主题切换圆按钮。英雄区大幅留白垂直居中，大号姓名（text-5xl font-extrabold）+ 打字机逐字输出的签名标语（琥珀色闪烁光标）+ 简短自我介绍（max-w-prose 限宽）+ 两个 CTA 按钮（琥珀实心 + 琥珀描边）。技能标签区圆角标签（bg-amber-50 text-amber-700），hover 微上浮。联系方式图标+文字水平排列，hover 图标变色。

作品展示页网格布局，纯白卡片 + 极细边框，底部文字链接式操作按钮，hover 上浮 + shadow-lg。

文章页桌面端左侧固定分类导航，右侧列表；移动端分类变为顶栏横向滚动。详情页 Markdown 靠左排版，大段留白营造阅读沉浸感。

### 动效

打字机效果：CSSTransition + setInterval 逐字输出，琥珀色竖线光标 blink 循环闪烁（@keyframes 控制 opacity 0↔1，step 切换）。卡片 hover 上浮 4px + shadow-lg，duration-300。主题切换图标 180° 旋转 + opacity 淡入淡出，duration-500。页面切换 fade + translateY(8px)。汉堡菜单 max-height + opacity 展开收起。

## Agent Extensions

当前阶段为项目脚手架搭建和代码编写，为纯本地创建任务，不使用 Agent Extensions。