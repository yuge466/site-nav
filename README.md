# 网站导航

一个基于 **React + Vite + Ant Design** 构建的网站导航工具，支持分类浏览和快捷跳转。

## 功能特性

- **分类导航**：左侧侧边栏展示所有网站分类，点击快速切换
- **网站直达**：以卡片网格展示网站，点击在新标签页打开
- **报表设计**：报表功能预留（待开发）

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果，模拟线上环境
npm run preview
```

## 数据配置

网站数据统一管理在 `src/data/sites.js` 中，每个分类包含：

- `key`：唯一标识
- `label`：分类显示名称
- `color`：卡片头像底色
- `sites`：网站列表（名称、链接、描述）

新增/删除网站只需修改此文件即可。

## 技术栈

- **React 19** — UI 框架
- **Vite 8** — 构建工具
- **Ant Design 6** — UI 组件库
- **Oxlint** — 代码检查

## 项目结构

```
src/
├── assets/          # 静态资源
├── data/
│   └── sites.js     # 网站导航数据
├── pages/
│   ├── SiteNav.jsx      # 网站直达页
│   └── ReportDesign.jsx # 报表设计（占位）
├── App.jsx          # 主应用布局
├── App.css          # 布局与组件样式
├── index.css        # 全局样式
└── main.jsx         # 入口文件
```
