// 主应用组件：负责整体布局（左侧导航 + 右侧内容区）与页面切换
// 菜单与路由均从 pages/index.jsx 的 pageConfigs 注册表驱动
import { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { Layout, Menu } from "antd";
import { CompassOutlined } from "@ant-design/icons";
import { pageConfigs } from "@/pages";
import { resolveSelectedKey } from "@/router";
import "./App.css";

const { Sider, Content } = Layout;

export default function App() {
  // 侧边栏展开的菜单项 key 集合（控制父级子菜单开合状态）
  const [openKeys, setOpenKeys] = useState(["sites"]);
  const navigate = useNavigate();
  const location = useLocation();

  // 菜单点击：跳转到对应路由（点击子菜单时用子项 path）
  const handleMenuClick = ({ key }) => {
    const item = pageConfigs
      .flatMap((p) => p.children ?? [p])
      .find((i) => i.key === key);
    if (item) navigate(item.path);
  };

  // 收集所有可选菜单 key（一级菜单 + 子菜单）
  const allKeys = pageConfigs.flatMap((p) =>
    p.children ? p.children.map((c) => c.key) : [p.key],
  );
  const selected = resolveSelectedKey(location.pathname);
  const selectedKeys = allKeys.includes(selected) ? [selected] : [];

  return (
    <Layout className="app-layout">
      {/* 左侧固定导航栏 */}
      <Sider className="app-sider" width={220}>
        <div className="logo">
          <CompassOutlined className="logo-icon" />
          <span className="logo-text">网站导航</span>
        </div>
        <Menu
          mode="inline"
          theme="light"
          items={pageConfigs}
          selectedKeys={selectedKeys}
          openKeys={openKeys}
          onOpenChange={setOpenKeys}
          onClick={handleMenuClick}
        />
      </Sider>
      {/* 右侧内容区：按路由渲染对应页面 */}
      <Content className="app-content">
        <Routes>
          {/* 根路径重定向到第一个网站分类 */}
          <Route
            path="/"
            element={<Navigate to={pageConfigs[0].children[0].path} replace />}
          />
          {/* 遍历注册表生成路由，组件以 element 形式挂载 */}
          {pageConfigs.map((p) => (
            <Route key={p.key} path={p.path} element={<p.component />} />
          ))}
          {/* 未匹配路径重定向到首页 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Content>
    </Layout>
  );
}
