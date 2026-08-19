// 页面注册表：集中管理侧边栏菜单、路由路径与页面组件的映射关系
// 新增功能模块时，只需在此追加一个配置项，无需修改 App.jsx
import { GlobalOutlined, BarChartOutlined } from "@ant-design/icons";
import SiteNav from "./SiteNav";
import ReportDesign from "./ReportDesign";
import { siteCategories } from "@/data/sites";

// 页面配置说明：
// - key: 菜单项唯一标识（一级菜单；网站分类子项以 "cat:" 开头）
// - path: 一级菜单的路由前缀（如 /sites、/report）
// - label: 菜单显示名称
// - icon: 一级菜单图标（可选）
// - component: 该页面渲染的组件
// - children: 子菜单项（可选，用于有二级菜单的功能），子项需带完整 path
export const pageConfigs = [
  {
    key: "sites",
    path: "/sites/:category",
    label: "网站分类",
    icon: <GlobalOutlined />,
    component: SiteNav,
    // 二级菜单：动态生成所有网站分类，路由形如 /sites/ai
    children: siteCategories.map((c) => ({
      key: `cat:${c.key}`,
      path: `/sites/${c.key}`,
      label: c.label,
    })),
  },
  {
    key: "report",
    path: "/report",
    label: "报表设计",
    icon: <BarChartOutlined />,
    component: ReportDesign,
  },
  // ===== 后续新增功能在此追加，例如 =====
  // {
  //   key: "data-center",
  //   path: "/data-center",
  //   label: "数据中心",
  //   icon: <DatabaseOutlined />,
  //   component: DataCenter,
  // },
];
