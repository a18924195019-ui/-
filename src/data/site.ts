export const site = {
  name: "sozealo",
  url: "https://www.sozealo.com",
  logo: "https://www.sozealo.com/images/sozealo-logo.svg",
  description:
    "sozealo 是面向企业、工厂、学校、活动团队的工作服定制品牌，提供 Polo衫、T恤、卫衣、外套、冲锋衣等品类的面料、版型、印花与刺绣定制。",
  phone: "+86-000-0000-0000",
  email: "quote@sozealo.com",
  areaServed: ["中国大陆", "企业团体", "工厂园区", "学校社团", "活动赛事团队"],
  address: "中国"
};

export const navItems = [
  { href: "/", label: "首页" },
  { href: "/products/polo-customization", label: "Polo衫定制" },
  { href: "/products/tshirt-customization", label: "T恤定制" },
  { href: "/products/hoodie-customization", label: "卫衣定制" },
  { href: "/products/jacket-customization", label: "外套定制" },
  { href: "/products/windbreaker-customization", label: "冲锋衣定制" },
  { href: "/process", label: "定制流程" },
  { href: "/cases", label: "客户案例" },
  { href: "/faq", label: "常见问题" },
  { href: "/contact", label: "联系询价" }
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const globalFaqs: FaqItem[] = [
  {
    question: "工作服定制最低起订量是多少？",
    answer:
      "sozealo 中文站初稿以 50 件作为常规起订量参考。Polo衫、T恤通常 50 件起，卫衣、外套和冲锋衣建议 80-100 件起；真实 MOQ 会根据面料库存、颜色、工艺和尺码分布调整。"
  },
  {
    question: "工作服定制交期一般多久？",
    answer:
      "常规交期为确认设计稿和样衣后 7-15 个工作日。复杂刺绣、多色丝网印、特殊面料或数量超过 1000 件时，建议预留 15-25 个工作日。"
  },
  {
    question: "可以先打样再大货生产吗？",
    answer:
      "可以。建议企业客户先确认面料、尺码、LOGO 位置和工艺样，再进入批量生产。样衣周期通常为 3-7 个工作日，具体以工艺复杂度为准。"
  },
  {
    question: "工作服可以印公司 LOGO 和员工名字吗？",
    answer:
      "可以。常用工艺包括电脑刺绣、丝网印、热转印、数码直喷和织唛。员工名字适合刺绣或热转印，小批量个性化成本会高于统一 LOGO。"
  },
  {
    question: "如何选择工作服面料克重？",
    answer:
      "夏季 T恤常用 180-220g 棉或棉混纺，Polo衫常用 200-240g 珠地布，卫衣常用 300-380g 毛圈或抓绒，外套和冲锋衣需结合防风、防泼水和保暖需求选择。"
  }
];

export const processSteps = [
  ["需求沟通", "确认品类、数量、预算、使用场景、尺码范围和交付日期。"],
  ["方案报价", "提供面料、颜色、工艺、LOGO 位置和包装方式建议，并给出明细报价。"],
  ["设计打样", "输出效果图或工艺图，必要时制作样衣，确认版型、面料和印绣效果。"],
  ["批量生产", "按确认样生产大货，进行裁剪、缝制、印花、刺绣、整烫和质检。"],
  ["验收交付", "核对数量、尺码、颜色、LOGO 位置和包装，安排发货或分批配送。"]
];
