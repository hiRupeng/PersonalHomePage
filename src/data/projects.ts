import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: '1',
    name: '电商后台管理系统',
    description:
      '基于 Vue 3 + Element Plus 构建的企业级后台管理系统，包含商品管理、订单处理、数据统计仪表盘等核心功能模块，支持角色权限控制与实时数据更新。',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    tags: ['Vue 3', 'TypeScript', 'Element Plus', 'ECharts'],
    demoUrl: 'https://example.com/demo1',
    sourceUrl: 'https://github.com',
  },
  {
    id: '2',
    name: '跨平台天气应用',
    description:
      '使用 React Native 开发的跨平台移动应用，接入 OpenWeather API 展示全球城市实时天气与七天预报，支持城市收藏、地图天气图层、推送通知等功能。',
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop',
    tags: ['React Native', 'TypeScript', 'API', 'Maps'],
    demoUrl: 'https://example.com/demo2',
    downloadUrl: '/downloads/weather-app.apk',
  },
  {
    id: '3',
    name: 'CLI 工具 - 项目脚手架',
    description:
      '基于 Node.js 开发的命令行脚手架工具，支持从模板快速初始化项目、自定义配置插件、Git 仓库一键克隆。已发布至 npm，月下载量 200+。',
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=600&h=400&fit=crop',
    tags: ['Node.js', 'CLI', 'npm', 'Commander.js'],
    sourceUrl: 'https://github.com',
  },
  {
    id: '4',
    name: '个人博客系统',
    description:
      '全栈博客系统，前端使用 Next.js 实现 SSR，后端采用 NestJS + PostgreSQL。支持 Markdown 编辑发布、标签分类、全文搜索和 RSS 订阅。',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'TypeScript'],
    demoUrl: 'https://example.com/demo4',
    sourceUrl: 'https://github.com',
  },
]
