// 网站导航数据配置：新增/删除网站只需修改此文件
// 每个 分类 包含：key（唯一标识）、label（显示名称）、color（小方块头像底色）、sites（网站列表）

const siteCategories = [
  {
    key: "nyly",
    label: "公司内部系统",
    color: "#10dee8ff",
    sites: [
      {
        name: "OA",
        url: "http://218.2.130.218:8001/seeyon/main.do",
        desc: "公司内部OA系统",
      },
      {
        name: "南京诺源医疗器械有限公司",
        url: "https://www.nuoyuanmedical.cn/",
        desc: "母公司官网",
      },
    ],
  },
  {
    key: "ai",
    label: "AI 工具",
    color: "#6a5acd",
    sites: [
      {
        name: "DeepSeek",
        url: "https://chat.deepseek.com",
        desc: "深度求索出品的对话助手",
      },
      {
        name: "Kimi",
        url: "https://www.kimi.com",
        desc: "月之暗面出品的对话助手",
      },
      {
        name: "豆包",
        url: "https://www.doubao.com",
        desc: "字节跳动出品的对话助手",
      },
      {
        name: "文心一言",
        url: "https://yiyan.baidu.com",
        desc: "百度出品的对话助手",
      },
      {
        name: "通义千问",
        url: "https://tongyi.aliyun.com",
        desc: "阿里出品的对话助手",
      },
      {
        name: "智谱清言",
        url: "https://chatglm.cn",
        desc: "智谱 AI 出品的对话助手",
      },
      {
        name: "ChatGPT",
        url: "https://chatgpt.com",
        desc: "OpenAI 出品的对话助手",
      },
      {
        name: "Gemini",
        url: "https://gemini.google.com",
        desc: "谷歌出品的对话助手",
      },
    ],
  },
  {
    key: "translate",
    label: "翻译",
    color: "#1677ff",
    sites: [
      {
        name: "百度翻译",
        url: "https://fanyi.baidu.com",
        desc: "百度出品的翻译工具",
      },
      {
        name: "谷歌翻译",
        url: "https://translate.google.com",
        desc: "谷歌出品的翻译工具",
      },
      {
        name: "DeepL",
        url: "https://www.deepl.com",
        desc: "以译文自然流畅著称",
      },
      {
        name: "网易有道翻译",
        url: "https://fanyi.youdao.com",
        desc: "网易出品的翻译工具",
      },
      {
        name: "腾讯翻译君",
        url: "https://fanyi.qq.com",
        desc: "腾讯出品的翻译工具",
      },
      {
        name: "必应翻译",
        url: "https://www.bing.com/translator",
        desc: "微软出品的翻译工具",
      },
    ],
  },
  {
    key: "literature",
    label: "文献检索",
    color: "#13c2c2",
    sites: [
      {
        name: "PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov",
        desc: "生物医药文献数据库",
      },
      {
        name: "Google 学术",
        url: "https://scholar.google.com",
        desc: "谷歌学术搜索",
      },
      {
        name: "Web of Science",
        url: "https://www.webofscience.com",
        desc: "综合引文数据库",
      },
      {
        name: "Scopus",
        url: "https://www.scopus.com",
        desc: "Elsevier 摘要引文数据库",
      },
      {
        name: "Embase",
        url: "https://www.embase.com",
        desc: "药物生物医学文献数据库",
      },
      {
        name: "Cochrane",
        url: "https://www.cochranelibrary.com",
        desc: "循证医学系统评价库",
      },
      {
        name: "中国知网",
        url: "https://www.cnki.net",
        desc: "中文学术文献数据库",
      },
      {
        name: "万方数据",
        url: "https://www.wanfangdata.com.cn",
        desc: "中文学术文献数据库",
      },
      {
        name: "维普",
        url: "https://www.cqvip.com",
        desc: "中文科技期刊数据库",
      },
    ],
  },
  {
    key: "cn-regulator",
    label: "中国药监机构/协会",
    color: "#fa8c16",
    sites: [
      { name: "国家药监局", url: "https://www.nmpa.gov.cn", desc: "NMPA 官网" },
      { name: "药品审评中心", url: "https://www.cde.org.cn", desc: "CDE 官网" },
      {
        name: "国家药典委员会",
        url: "https://www.chp.org.cn",
        desc: "药典标准查询",
      },
      {
        name: "药品评价中心",
        url: "https://www.adr.org.cn",
        desc: "药品不良反应监测",
      },
      {
        name: "国家医保局",
        url: "https://www.nhsa.gov.cn",
        desc: "医保政策与目录",
      },
      {
        name: "中国药学会",
        url: "https://www.cpa.org.cn",
        desc: "中国药学会官网",
      },
      {
        name: "中国医药企业管理协会",
        url: "https://www.cpema.org",
        desc: "医药行业组织",
      },
    ],
  },
  {
    key: "foreign-regulator",
    label: "国外药监机构/协会",
    color: "#52c41a",
    sites: [
      {
        name: "美国 FDA",
        url: "https://www.fda.gov",
        desc: "美国食品药品监督管理局",
      },
      {
        name: "欧盟 EMA",
        url: "https://www.ema.europa.eu",
        desc: "欧洲药品管理局",
      },
      {
        name: "日本 PMDA",
        url: "https://www.pmda.go.jp",
        desc: "日本药品医疗器械局",
      },
      {
        name: "英国 MHRA",
        url: "https://www.gov.uk/government/organisations/medicines-and-healthcare-products-regulatory-agency",
        desc: "英国药品和健康产品管理局",
      },
      {
        name: "加拿大卫生部",
        url: "https://www.canada.ca/en/health-canada.html",
        desc: "加拿大药品监管机构",
      },
      {
        name: "澳大利亚 TGA",
        url: "https://www.tga.gov.au",
        desc: "澳大利亚药品管理局",
      },
      { name: "WHO", url: "https://www.who.int", desc: "世界卫生组织" },
      {
        name: "ICH",
        url: "https://www.ich.org",
        desc: "人用药品技术要求国际协调理事会",
      },
      { name: "DIA", url: "https://www.diaglobal.org", desc: "药物信息协会" },
    ],
  },
  {
    key: "patent",
    label: "专利检索",
    color: "#eb2f96",
    sites: [
      {
        name: "Google 专利",
        url: "https://patents.google.com",
        desc: "谷歌专利检索",
      },
      {
        name: "国家知识产权局",
        url: "https://www.cnipa.gov.cn",
        desc: "CNIPA 官网",
      },
      {
        name: "专利检索系统",
        url: "https://pss-system.cponline.cnipa.gov.cn",
        desc: "CNIPA 官方检索系统",
      },
      {
        name: "Espacenet",
        url: "https://worldwide.espacenet.com",
        desc: "欧洲专利局检索库",
      },
      {
        name: "WIPO PATENTSCOPE",
        url: "https://patentscope.wipo.int",
        desc: "国际专利检索库",
      },
      { name: "USPTO", url: "https://www.uspto.gov", desc: "美国专利商标局" },
      {
        name: "SooPAT",
        url: "https://www.soopat.com",
        desc: "中文专利搜索引擎",
      },
      {
        name: "智慧芽",
        url: "https://www.zhihuiya.com",
        desc: "专利检索分析平台",
      },
    ],
  },
  {
    key: "pharmacopoeia",
    label: "药典查询",
    color: "#f40c0cff",
    sites: [
      {
        name: "蒲标网",
        url: "https://www.pubiao.com",
        desc: "中药材标准、中药饮片炮制规范查询",
      },
      {
        name: "药智网",
        url: "https://www.yaozh.com",
        desc: "药品标准、药典、说明书综合查询",
      },
      {
        name: "国家药典委员会",
        url: "https://www.chp.org.cn",
        desc: "中国药典官方发布与标准查询",
      },
      {
        name: "药品标准查询",
        url: "https://www.nmpa.gov.cn/xxgk/ypbz/index.html",
        desc: "国家药监局药品标准公开查询",
      },
      {
        name: "中药材天地网",
        url: "https://www.zytmg.com",
        desc: "中药材品种、产地、价格信息",
      },
      {
        name: "药融云",
        url: "https://www.pharnexcloud.com",
        desc: "药品研发与注册信息查询",
      },
    ],
  },
];

export { siteCategories };
