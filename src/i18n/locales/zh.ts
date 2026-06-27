import type { DeepPartial, Dict } from "../merge";

// Chinese (Simplified) — first-pass translation; brand & technical codes stay literal.
export const zh: DeepPartial<Dict> = {
  meta: {
    homeTitle: "MARLSBORO Group — 编织袋与软包装制造商",
    description:
      "BOPP 编织袋、PP 编织袋及软包装制造商。以品质与创新驱动，年产能 4500 万只袋。",
  },
  nav: {
    home: "首页",
    about: "关于我们",
    products: "产品",
    industries: "行业解决方案",
    sustainability: "可持续",
    certifications: "认证",
    careers: "招聘",
    contact: "联系",
    faqs: "常见问题",
  },
  navGroups: {
    about: { aboutUs: "关于我们", values: "企业价值观", process: "我们的流程", founder: "创始人寄语", vision: "2025 愿景" },
    productCols: { woven: "编织袋 (PP/BOPP)", flexible: "软包装", addons: "选配与定制", security: "防伪安全" },
  },
  cta: {
    explore: "浏览产品",
    quote: "索取报价",
    brochure: "下载手册",
    learnMore: "了解更多",
    getInTouch: "联系我们",
    viewAll: "查看全部",
    allProducts: "全部产品",
    allIndustries: "全部行业",
    sendEnquiry: "发送询盘",
    apply: "投递简历",
    backHome: "返回首页",
  },
  common: { breadcrumbHome: "首页", toBeConfirmed: "待确认", photoCaption: "工厂 / 产品照片 — 待提供", menu: "菜单", close: "关闭" },
  hero: {
    eyebrow: "PP 袋与软质复合膜制造商",
    heading: "以创新赋能包装行业",
    intro:
      "MARLSBORO Group 是 BOPP 编织袋、PP 编织袋及软包装解决方案的领先且值得信赖的制造商。我们以品质、创新和客户满意为驱动，将先进制造与严格的质量标准相结合，提供保护产品、提升品牌并建立长期合作关系的包装。",
    ctaProducts: "浏览产品",
    ctaQuote: "索取报价",
  },
  stats: { experience: "年经验", capacity: "袋 / 年", looms: "织机", production: "袋 / 年（产量）" },
  home: {
    about: { eyebrow: "关于我们", heading: "每一只袋都凝聚工程匠心", body: "从 2014 年创立的聚合物业务到现代化制造，MARLSBORO Group 将先进设备与以人为本的文化相结合。" },
    products: { eyebrow: "我们的产品", heading: "完整的包装系列", body: "为性能、保护与品牌影响力而设计的编织与软包装。" },
    industries: { eyebrow: "服务行业", heading: "深受各行业信赖", body: "为推动世界运转的行业提供精准包装解决方案。" },
    process: { eyebrow: "工作方式", heading: "从询盘到出货", body: "每一笔订单背后都有严谨、质量把控的流程。" },
    sustainability: { eyebrow: "可持续", heading: "有意义的包装", body: "可回收材料与负责任的制造，融入每一层。" },
    certifications: { eyebrow: "品质与合规", heading: "建立在可信赖的标准之上" },
    finalCta: { heading: "携手打造保护您产品与品牌的包装。", body: "告诉我们您的需求，我们的团队将在一个工作日内回复。" },
  },
  about: { hero: { eyebrow: "关于我们", heading: "以品质立基，以创新驱动", sub: "MARLSBORO Group 背后的故事、价值观与团队。" } },
  products: { hero: { eyebrow: "我们的产品", heading: "为性能而生的包装", sub: "完整的编织袋与软包装系列，可按行业定制。" }, overviewHeading: "产品类别" },
  industries: { hero: { eyebrow: "行业", heading: "深受各行业信赖", sub: "为推动世界运转的行业提供精准包装解决方案。" }, overviewHeading: "服务行业", backToAll: "全部行业" },
  sustainability: { hero: { eyebrow: "可持续", heading: "有意义的包装", sub: "为更美好的明天负责任地制造——绝不牺牲性能。" } },
  certifications: { hero: { eyebrow: "认证", heading: "可验证的品质", sub: "独立标准为我们的制造提供支撑。" } },
  careers: { hero: { eyebrow: "招聘", heading: "成就有意义的事业", sub: "与一支重视创意、诚信与影响力的团队共同成长。" } },
  contact: {
    hero: { eyebrow: "联系", heading: "聊聊包装", sub: "给我们留言，我们的团队将在一个工作日内回复。" },
    detailsHeading: "直接联系我们",
    mapHeading: "找到我们",
    labels: { address: "地址", phone: "电话", email: "邮箱", website: "网站", linkedin: "领英" },
    form: { heading: "发送询盘", name: "姓名", company: "公司 / 单位", email: "电子邮箱", phone: "电话", subject: "主题", message: "留言", submit: "提交询盘", success: "谢谢！我们已收到您的询盘，将在一个工作日内回复。", again: "再发一条询盘" },
  },
  faqs: { hero: { eyebrow: "常见问题", heading: "常见问题解答", sub: "最常被问到的问题。" } },
  footer: {
    tagline: "BOPP 编织袋、PP 编织袋及软包装解决方案制造商。",
    quickLinks: "快速链接", explore: "探索", getInTouch: "联系我们", rights: "版权所有。",
    links: { brochure: "下载手册", careers: "招聘", certifications: "认证", sustainability: "可持续", faqs: "常见问题", privacy: "隐私政策", terms: "使用条款" },
  },
  notFound: { title: "页面未找到", body: "您访问的页面不存在或已移动。" },
};
