// React 应用入口文件：挂载根组件到页面的 #root 节点
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css"; // 全局样式
import App from "./App.jsx"; // 根组件（整体布局与路由切换）

createRoot(document.getElementById("root")).render(
  // StrictMode 用于在开发环境高亮潜在问题，生产构建无副作用
  <StrictMode>
    {/* BrowserRouter：启用 History 路由（URL 如 /sites/ai），需服务器支持刷新回退 */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
