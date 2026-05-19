import environmentReception from "./assets/environment-reception.png";
import environmentGrooming from "./assets/environment-grooming.png";
import environmentLounge from "./assets/environment-lounge.png";

export const navLinks = [
  { label: "洗护服务", href: "#services" },
  { label: "安心流程", href: "#experience" },
  { label: "店内环境", href: "#environment" },
  { label: "价格", href: "#pricing" },
  { label: "造型作品", href: "#gallery" },
  { label: "预约", href: "#booking" }
];

export const stats = [
  { value: "12+", label: "年洗护经验" },
  { value: "4.9", label: "到店用户评分" },
  { value: "30min", label: "可视化接宠沟通" },
  { value: "1:1", label: "专属护理档案" }
];

export const services = [
  {
    title: "标准洗护",
    description: "梳毛、沐浴、吹干、耳眼清洁、脚底毛和指甲基础护理。",
    price: "¥98 起",
    meta: "约 60-120 分钟",
    icon: "M4 14c4-2 12-2 16 0M7 14v5m10-5v5M8 10c0-2.2 1.8-4 4-4s4 1.8 4 4"
  },
  {
    title: "美容造型",
    description: "泰迪圆头、比熊蘑菇头、柴犬修边、长毛猫开结修整。",
    price: "¥188 起",
    meta: "含造型沟通",
    icon: "M7 4h10M9 8h6m-7 4h8m-6 4h4M5 20h14"
  },
  {
    title: "皮毛养护",
    description: "针对干燥、浮毛、油脂重和敏感肌，搭配低刺激护理产品。",
    price: "¥68 起",
    meta: "可叠加洗护",
    icon: "M12 3c4 4 6 7.2 6 10a6 6 0 0 1-12 0c0-2.8 2-6 6-10ZM9 14c.7 1.5 1.7 2.2 3 2.2"
  },
  {
    title: "幼宠适应",
    description: "首次洗护减压训练，低风量引导，让幼宠建立轻松体验。",
    price: "¥128 起",
    meta: "3-8 月龄适用",
    icon: "M8 11h8M12 7v8M5 20h14V8l-7-5-7 5v12Z"
  }
];

export const features = [
  {
    step: "1",
    title: "接宠评估",
    description: "记录体重、毛量、皮肤状态和护理禁忌，避免“一套流程洗到底”。"
  },
  {
    step: "2",
    title: "独立清洁",
    description: "浴池、毛巾、梳具和吹水区域逐宠消毒，猫狗分时段安排。"
  },
  {
    step: "3",
    title: "离店反馈",
    description: "交付护理记录，提示掉毛、皮屑、耳垢、指甲和体表异常情况。"
  }
];

export const environmentPoints = [
  {
    title: "接待等候区",
    description: "暖木、石材与玉绿色细节，主人等候时可以看到护理动线。"
  },
  {
    title: "透明洗护区",
    description: "玻璃分区、独立浴池和整理台，让清洁过程明亮可视。"
  },
  {
    title: "护理休息区",
    description: "洗护后短暂安置与定妆拍摄，减少宠物离店前的紧张感。"
  }
];

export const environmentSlides = [
  {
    image: environmentReception,
    alt: "高端宠物洗护店接待与等候区",
    title: "接待与等候区",
    description: "石材前台、暖木陈列和舒适等候座，让第一次到店也从容。"
  },
  {
    image: environmentGrooming,
    alt: "透明玻璃隔断的宠物洗护区",
    title: "透明洗护区",
    description: "玻璃隔断内配置专业浴池、吹水台和护理工具，明亮洁净。"
  },
  {
    image: environmentLounge,
    alt: "宠物护理后的休息与拍照区域",
    title: "护理休息区",
    description: "独立休息格、低位造型台和柔和灯光，适合恢复情绪与定妆拍摄。"
  }
];

export const pricingRows = [
  { item: "基础洗护", detail: "沐浴、吹干、清耳、剪甲", small: "¥98-158", large: "¥198 起" },
  { item: "精修造型", detail: "全身修剪、脸型设计", small: "¥188-288", large: "¥358 起" },
  { item: "低敏护理", detail: "敏感肌洗剂、舒缓护理", small: "+¥68", large: "+¥98" },
  { item: "开结护理", detail: "按毛结面积和耗时评估", small: "¥40/30分钟", large: "¥60/30分钟" }
];

export const galleryItems = [
  {
    label: "蓬松洗护",
    alt: "洗护后的金毛",
    image: "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=900&q=82",
    className: "tall"
  },
  {
    label: "脸型修剪",
    alt: "宠物造型细节",
    image: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=800&q=82"
  },
  {
    label: "幼宠适应",
    alt: "小型犬洗护造型",
    image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=800&q=82"
  },
  {
    label: "猫咪护理",
    alt: "猫咪洗护后的状态",
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=1200&q=82",
    className: "wide"
  }
];

export const reviews = [
  {
    body: "“我家狗子第一次没有边洗边发抖，护理师会一直跟它说话，回来香香软软。”",
    author: "糯米主人"
  },
  {
    body: "“猫咪打结处理得很耐心，没有硬扯，回家后情绪也很稳定。”",
    author: "小满主人"
  },
  {
    body: "“价格透明，洗完会说耳朵和皮肤情况，这点很安心。”",
    author: "可乐主人"
  }
];

export const petOptions = ["小型犬", "中型犬", "大型犬", "猫咪"];
export const serviceOptions = ["基础洗护", "美容造型", "皮毛养护", "幼宠适应"];
export const timeOptions = ["10:00-12:00", "13:00-15:00", "15:00-17:00", "17:00-19:00"];
