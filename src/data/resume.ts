import type { ResumeSection } from '@/types'

export const resumeSections: ResumeSection[] = [
  {
    title: '工作经历',
    items: [
      {
        id: 'work-1',
        title: '高级前端开发工程师',
        subtitle: '某科技有限公司',
        date: '2022.06 - 至今',
        description:
          '负责核心产品前端架构设计与开发，使用 Vue 3 + TypeScript + Vite 技术栈搭建项目。主导组件库建设，优化首屏加载速度 40%。参与技术面试与团队 Code Review 规范制定。',
      },
      {
        id: 'work-2',
        title: '前端开发工程师',
        subtitle: '某互联网公司',
        date: '2020.03 - 2022.05',
        description:
          '参与电商平台前端开发，使用 React + TypeScript 完成多个业务模块。负责移动端 H5 适配方案，推动从 jQuery 到现代化框架的技术迁移。编写内部技术文档与分享。',
      },
      {
        id: 'work-3',
        title: '初级前端开发',
        subtitle: '某初创团队',
        date: '2018.07 - 2020.02',
        description:
          '负责公司官网及后台管理系统的前端开发，使用 Vue 2 + Element UI 完成页面迭代。独立承担 UI 还原与交互实现，积累了组件化开发与前后端协作经验。',
      },
    ],
  },
  {
    title: '教育背景',
    items: [
      {
        id: 'edu-1',
        title: '计算机科学与技术 · 本科',
        subtitle: '某大学',
        date: '2014.09 - 2018.06',
        description:
          '主修课程：数据结构、操作系统、计算机网络、数据库原理。在校期间参与多个编程竞赛并获得省级奖项，毕业设计为「基于 Vue 的个人知识管理系统」。',
      },
    ],
  },
  {
    title: '专业技能',
    items: [
      {
        id: 'skill-1',
        title: '前端开发',
        subtitle: '',
        date: '',
        description:
          '精通 Vue 3 / React 生态，熟悉 Composition API 与 Hooks 编程模式。掌握 TypeScript、Tailwind CSS、Vite / Webpack 构建工具链，具备组件库设计与性能优化经验。',
      },
      {
        id: 'skill-2',
        title: '工程化 & 工具链',
        subtitle: '',
        date: '',
        description:
          '熟练使用 Git 进行团队协作，熟悉 CI/CD 流程与 ESLint / Prettier 规范配置。具备 Node.js 中间层开发能力，了解 Docker 基础与 Nginx 部署。',
      },
      {
        id: 'skill-3',
        title: '其他',
        subtitle: '',
        date: '',
        description:
          '了解 Python / Rust 基础，对 WebAssembly 有初步探索。关注前端性能监控与可观测性，有技术写作习惯，乐于通过博客分享开发经验。',
      },
    ],
  },
]
