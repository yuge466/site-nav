// 路由工具函数：集中处理菜单高亮解析等路由相关逻辑
import { pageConfigs } from "@/pages";

// 根据当前路径解析菜单高亮 key：
// - /sites/xxx → 高亮对应的分类子项（cat:xxx）
// - 其他一级路径 → 高亮对应的一级菜单
export function resolveSelectedKey(pathname) {
  const sitesMatch = pathname.match(/^\/sites\/([^/]+)/);
  if (sitesMatch) return `cat:${sitesMatch[1]}`;

  const page = pageConfigs.find((p) => pathname.startsWith(p.path));
  return page?.key;
}
