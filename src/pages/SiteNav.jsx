// 网站直达页组件：根据路由参数 /sites/:category 展示对应分类的网站卡片
import { useParams } from "react-router-dom";
import { siteCategories } from "@/data/sites";

export default function SiteNav() {
  // 从 URL 读取当前分类 key（如 /sites/ai → "ai"）
  const { category } = useParams();
  // 根据分类 key 找到对应分类；找不到时回退到第一个分类
  const current =
    siteCategories.find((c) => c.key === category) ?? siteCategories[0];

  return (
    <div className="site-nav">
      {/* 分类标题栏：色点 + 分类名 + 网站数量 */}
      <div className="site-nav-header">
        <span className="category-dot" style={{ background: current.color }} />
        <h2 className="category-title">{current.label}</h2>
        <span className="category-count">{current.sites.length} 个网站</span>
      </div>
      {/* 网站卡片网格 */}
      <div className="site-grid">
        {current.sites.map((site) => (
          <a
            key={site.url}
            href={site.url}
            target="_blank"
            rel="noreferrer"
            className="site-card"
            title={site.desc || site.name} // 悬停提示：优先显示描述
          >
            {/* 首字母头像：背景色取分类色，内容为网站名首字 */}
            <div
              className="site-avatar"
              style={{ background: current.color }}
            >
              {site.name.slice(0, 1)}
            </div>
            <div className="site-name">{site.name}</div>
            <div className="site-desc">{site.desc}</div>
          </a>
        ))}
      </div>
    </div>
  )
}
