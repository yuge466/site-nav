// Vite 构建配置（同时作为 Vitest 测试配置）
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()], // React 官方插件（支持 JSX 与 Fast Refresh）
  resolve: {
    alias: {
      // 路径别名：@ 指向 src 目录，简化导入（如 '@/pages/SiteNav'）
      '@': import.meta.dirname + '/src',
    },
  },
  test: {
    environment: 'jsdom', // 提供浏览器 DOM 环境供组件测试使用
    globals: true, // 全局注入 describe/it/expect 等测试 API
    setupFiles: ['./src/test/setup.js'], // 测试前的公共初始化
    css: false, // 测试中不加载 CSS，避免样式依赖影响
  },
})
