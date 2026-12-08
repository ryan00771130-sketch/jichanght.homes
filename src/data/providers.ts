export interface ProviderPlan {
  name: string;
  monthlyGB: number;
  monthlyPrice?: number;
  quarterlyPrice?: number;
  halfYearPrice?: number;
  annualPrice?: number;
  resetPackPrice?: number;
  note?: string;
  isAnnualOnly?: boolean;
  isCustom?: boolean;
}

export interface OneTimePack {
  name: string;
  totalGB: number;
  price: number;
  validity: string;
}

export interface ProviderCoupon {
  code: string;
  discountLabel: string;
  scope: string;
  iosCode?: string;
}

export type ProviderTier = 'S' | 'A' | 'B';

export interface Provider {
  rank: number;
  slug: string;
  name: string;
  alias?: string;
  tier: ProviderTier;
  founded: string; // YYYY-MM
  foundedYear: number;
  verifiedAt: string;
  lineType: string;
  lineBadges: ('IEPL' | 'IPLC' | 'BGP' | '原生IP')[];
  protocols: string[];
  hasTrojan: boolean;
  hasVless: boolean;
  hasSS: boolean;
  deviceLimit: string;
  payments: string[];
  clients: string;
  /** 入门月付（元），无常规月付时为 null */
  entryMonthlyPrice: number | null;
  /** 年付折合月均最低价（元/月） */
  annualMonthlyAvg: number | null;
  /** 最优边际单价（元/GB），按常规最高性价比年付或月付折算 */
  bestPricePerGB: number | null;
  /** 最高单月流量（GB） */
  maxMonthlyGB: number;
  /** 是否提供不限时/长效一次性流量包 */
  hasOneTimePack: boolean;
  /** 综合百分制评分 */
  score: number;
  coupon?: ProviderCoupon;
  iosCode?: string;
  officialUrl: string;
  summary: string;
  highlights: string[];
  audience: string[];
  pros: string[];
  cons: string[];
  plans: ProviderPlan[];
  oneTimePacks: OneTimePack[];
}

export const VERIFIED_DATE = '2026-12-07';

export const PROVIDERS: Provider[] = [
  {
    rank: 1,
    slug: 'shenxing-jiasu',
    name: '神行加速',
    tier: 'S',
    founded: '2025-09',
    foundedYear: 2025,
    verifiedAt: VERIFIED_DATE,
    lineType: 'IEPL 专线',
    lineBadges: ['IEPL'],
    protocols: ['VLESS'],
    hasTrojan: false,
    hasVless: true,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 19.88,
    annualMonthlyAvg: 8.0,
    bestPricePerGB: 0.083,
    maxMonthlyGB: 666,
    hasOneTimePack: true,
    score: 96.8,
    coupon: {
      code: 'sx0077',
      discountLabel: '全场 8 折优惠',
      scope: '周期套餐与多档主力方案适用',
      iosCode: 'sxjs',
    },
    iosCode: 'sxjs',
    officialUrl: 'https://wuhan01.shenxingaff.com/#/?code=WUQMrgI8',
    summary:
      '神行加速提供 ¥96/年（60GB/月）年付特惠与 ¥19.88 起多档 IEPL 专线周期套餐，另设 100GB–555GB 一次性不限时流量包，支持 8 折券 sx0077。',
    highlights: ['IEPL 专线', '¥96/年特惠', '不限时流量包', 'VLESS 协议', '不限设备'],
    audience: ['高频办公与 AI 研发', '低门槛年付党', '需要不限时备用包用户'],
    pros: [
      '全系 IEPL 专线 + VLESS 协议，晚高峰延迟与丢包控制出色',
      '同时覆盖 ¥96/年轻量档、¥19.88 月付档与三档不限时流量包',
      '提供 8 折优惠码 sx0077 与独立重置包，补流量灵活',
    ],
    cons: [
      '开业时间较短（2025 年 9 月），长周期口碑仍在持续沉淀',
      '仅公开 VLESS 协议，部分老旧设备需升级客户端内核',
    ],
    plans: [
      { name: '神行-年付特惠版', monthlyGB: 60, annualPrice: 96, resetPackPrice: 10, isAnnualOnly: true, note: '每 30 天刷新，约 ¥8.00/月' },
      { name: '神行·性价比包', monthlyGB: 100, monthlyPrice: 19.88, quarterlyPrice: 53.88, halfYearPrice: 101.88, annualPrice: 190.88, resetPackPrice: 9.88 },
      { name: '神行·基础包', monthlyGB: 150, monthlyPrice: 24.88, quarterlyPrice: 67.88, halfYearPrice: 126.88, annualPrice: 238.88, resetPackPrice: 12 },
      { name: '神行·进阶包', monthlyGB: 300, monthlyPrice: 38.88, quarterlyPrice: 104.88, halfYearPrice: 198.88, annualPrice: 373.88, resetPackPrice: 20 },
      { name: '神行·尊享包', monthlyGB: 666, monthlyPrice: 68.88, quarterlyPrice: 185.88, halfYearPrice: 351.88, annualPrice: 661.88, resetPackPrice: 33 },
    ],
    oneTimePacks: [
      { name: '神行·不限时小包', totalGB: 100, price: 99, validity: '一次购买，永久不限时' },
      { name: '神行·不限时大包', totalGB: 333, price: 298, validity: '一次购买，永久不限时' },
      { name: '神行·不限时至尊包', totalGB: 555, price: 489, validity: '一次购买，永久不限时' },
    ],
  },
  {
    rank: 2,
    slug: 'dalaoyun',
    name: '大佬云',
    tier: 'S',
    founded: '2024-07',
    foundedYear: 2024,
    verifiedAt: VERIFIED_DATE,
    lineType: 'IEPL 专线',
    lineBadges: ['IEPL'],
    protocols: ['VLESS'],
    hasTrojan: false,
    hasVless: true,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 19.99,
    annualMonthlyAvg: 8.0,
    bestPricePerGB: 0.097,
    maxMonthlyGB: 600,
    hasOneTimePack: true,
    score: 95.4,
    coupon: {
      code: 'dly88',
      discountLabel: '月付 8 折优惠',
      scope: '仅限月付周期套餐使用',
      iosCode: 'dly',
    },
    iosCode: 'dly',
    officialUrl: 'https://fugui0077.dalaoyunaff.com/#/?code=Wpfk4XD5',
    summary:
      '大佬云自 2024 年 7 月稳定运营，提供 ¥96/年活动包与 ¥19.99 起多档 IEPL 专线套餐（月付 8 折券 dly88），并提供 200GB/500GB 不限时随心包。',
    highlights: ['IEPL 专线', '运营超 2 年', '月付 8 折', '200G/500G 不限时'],
    audience: ['追求稳定性的主力用户', '4K 流媒体与 AI 重度用户', '多设备家庭共享'],
    pros: [
      '2024 年 7 月上线，跨年稳定运营口碑扎实',
      '月付 8 折券 dly88 降低首次试错成本，首月低至 ¥15.99',
      '不限设备数，兼顾自研客户端与标准通用订阅',
    ],
    cons: [
      '优惠码 dly88 仅限月付档位，年付档无法叠加折扣',
      '一次性随心包起购门槛为 200GB（¥268），缺少百元内小包',
    ],
    plans: [
      { name: '年付活动包', monthlyGB: 60, annualPrice: 96, isAnnualOnly: true, note: '每 30 天重置，约 ¥8.00/月' },
      { name: '财云·福利版', monthlyGB: 100, monthlyPrice: 19.99, quarterlyPrice: 53.99, halfYearPrice: 99.99, annualPrice: 188.99 },
      { name: '初云·进阶版', monthlyGB: 150, monthlyPrice: 25, quarterlyPrice: 68, halfYearPrice: 128, annualPrice: 238 },
      { name: '凌云·基础版', monthlyGB: 300, monthlyPrice: 43, quarterlyPrice: 123, halfYearPrice: 228, annualPrice: 408 },
      { name: '御云·高级版', monthlyGB: 600, monthlyPrice: 73, quarterlyPrice: 210, halfYearPrice: 388, annualPrice: 696 },
    ],
    oneTimePacks: [
      { name: '闲云·随心包', totalGB: 200, price: 268, validity: '不限时，用完即止' },
      { name: '悠云·长享包', totalGB: 500, price: 498, validity: '不限时，用完即止' },
    ],
  },
  {
    rank: 3,
    slug: 'liulianyun',
    name: '榴莲云',
    tier: 'S',
    founded: '2024-11',
    foundedYear: 2024,
    verifiedAt: VERIFIED_DATE,
    lineType: 'IEPL 专线',
    lineBadges: ['IEPL'],
    protocols: ['通用订阅（协议未公开）'],
    hasTrojan: false,
    hasVless: false,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 24,
    annualMonthlyAvg: 8.0,
    bestPricePerGB: 0.1,
    maxMonthlyGB: 800,
    hasOneTimePack: true,
    score: 93.6,
    coupon: {
      code: 'll88',
      discountLabel: '8 折优惠券',
      scope: '主力周期套餐适用',
      iosCode: 'lly',
    },
    iosCode: 'lly',
    officialUrl: 'https://zyrrz.liulianyunaff.com/#/?code=Y6A1M1MN',
    summary:
      '榴莲云含金枕小包年付特惠（¥96/年，60GB/月）与 140GB–800GB 大流量 IEPL 月付套餐（月付 ¥24 起，8 折券 ll88），另有 100GB/500GB 终身不限时包。',
    highlights: ['IEPL 专线', '140GB 起步大流量', '8 折券 ll88', '终身不限时包'],
    audience: ['中重度流媒体用户', '需要 100GB 不限时备用包用户'],
    pros: [
      '常规月付起步即给 140GB/月，最高 800GB/月，单 GB 成本低',
      '提供 100GB（¥99）与 500GB（¥498）两档终身不限时包',
      '支持 8 折券 ll88，折后入门月付 ¥19.20',
    ],
    cons: [
      '公开档案未披露底层传输协议类型，技术极客需导入订阅后核查',
      '常规月付原价 ¥24 起，略高于 ¥19.88 阵营',
    ],
    plans: [
      { name: '金枕小包·年付特惠版', monthlyGB: 60, annualPrice: 96, isAnnualOnly: true, note: '每 30 天刷新，约 ¥8.00/月' },
      { name: '小榴莲', monthlyGB: 140, monthlyPrice: 24, quarterlyPrice: 65, halfYearPrice: 122, annualPrice: 230 },
      { name: '好榴莲', monthlyGB: 260, monthlyPrice: 40, quarterlyPrice: 108, halfYearPrice: 204, annualPrice: 384 },
      { name: '猫山王', monthlyGB: 420, monthlyPrice: 60, quarterlyPrice: 162, halfYearPrice: 306, annualPrice: 576 },
      { name: '大黑刺', monthlyGB: 800, monthlyPrice: 100, quarterlyPrice: 270, halfYearPrice: 510, annualPrice: 960 },
    ],
    oneTimePacks: [
      { name: '防腐小榴莲', totalGB: 100, price: 99, validity: '终身不限时，用完为止' },
      { name: '防腐大榴莲', totalGB: 500, price: 498, validity: '终身不限时，用完为止' },
    ],
  },
  {
    rank: 4,
    slug: 'yunjiexian',
    name: '云界线',
    tier: 'S',
    founded: '2024-04',
    foundedYear: 2024,
    verifiedAt: VERIFIED_DATE,
    lineType: 'IEPL 专线',
    lineBadges: ['IEPL'],
    protocols: ['VLESS'],
    hasTrojan: false,
    hasVless: true,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 19.88,
    annualMonthlyAvg: 8.0,
    bestPricePerGB: 0.107,
    maxMonthlyGB: 520,
    hasOneTimePack: true,
    score: 93.2,
    coupon: {
      code: 'yjx888',
      discountLabel: '8 折优惠券',
      scope: '主力套餐适用',
      iosCode: 'yjx',
    },
    iosCode: 'yjx',
    officialUrl: 'https://fugui0077.yunjiexianaff.com/#/?code=FVkiFyAx',
    summary:
      '云界线自 2024 年 4 月运营，提供 ¥96/年特惠与 ¥19.88 起周期套餐（8 折券 yjx888），以及 50GB/100GB/200GB/500GB 四档一次性不限时流量包。',
    highlights: ['老牌稳定 2.5 年+', '50GB 起步不限时包', 'IEPL + VLESS', '8 折券 yjx888'],
    audience: ['追求长周期稳定的老牌党', '低门槛备用流量包需求者'],
    pros: [
      '2024 年 4 月上线，属于全库最早一批老牌 IEPL 专线服务商',
      '四档不限时流量包梯度完整，50GB 仅 ¥48.88 即可入手备用',
      '提供 8 折券 yjx888，不限设备数',
    ],
    cons: [
      '最高周期档位为 520GB/月，超大流量重度用户选择空间相对有限',
      '年付折后相较月付折扣幅度略温和',
    ],
    plans: [
      { name: '云界线-年付特惠版', monthlyGB: 60, annualPrice: 96, isAnnualOnly: true, note: '按月重置，约 ¥8.00/月' },
      { name: '云界线·性价包', monthlyGB: 100, monthlyPrice: 19.88, quarterlyPrice: 52, halfYearPrice: 108, annualPrice: 212 },
      { name: '云界线·基础包', monthlyGB: 150, monthlyPrice: 24.88, quarterlyPrice: 66, halfYearPrice: 138, annualPrice: 268 },
      { name: '云界线·进阶包', monthlyGB: 300, monthlyPrice: 38.88, quarterlyPrice: 108, halfYearPrice: 216, annualPrice: 384 },
      { name: '云界线·旗舰包', monthlyGB: 520, monthlyPrice: 68.88, quarterlyPrice: 190, halfYearPrice: 364, annualPrice: 678 },
    ],
    oneTimePacks: [
      { name: '云界线-50G不限时流量包', totalGB: 50, price: 48.88, validity: '不限时，用完即止' },
      { name: '云界线-100G不限时流量包', totalGB: 100, price: 98.88, validity: '不限时，用完即止' },
      { name: '云界线-200G一次性流量包', totalGB: 200, price: 199, validity: '不限时，用完即止' },
      { name: '云界线-尊享不限时包 (500G)', totalGB: 500, price: 499, validity: '永久有效，用完为止' },
    ],
  },
  {
    rank: 5,
    slug: 'shandianshu',
    name: '闪电鼠',
    tier: 'S',
    founded: '2024-08',
    foundedYear: 2024,
    verifiedAt: VERIFIED_DATE,
    lineType: 'IEPL 专线',
    lineBadges: ['IEPL'],
    protocols: ['VLESS', 'Shadowsocks'],
    hasTrojan: false,
    hasVless: true,
    hasSS: true,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 19.88,
    annualMonthlyAvg: 8.0,
    bestPricePerGB: 0.112,
    maxMonthlyGB: 500,
    hasOneTimePack: true,
    score: 92.5,
    coupon: {
      code: 'sd88',
      discountLabel: '月付 8 折券',
      scope: '仅限月付周期套餐使用',
      iosCode: 'sds',
    },
    iosCode: 'sds',
    officialUrl: 'https://fugui0077.shandianshuaff.com/#/?code=KSByEAn9',
    summary:
      '闪电鼠提供 ¥96/年限时钜惠小包与 ¥19.88 起月付套餐（8 折券 sd88 仅限月付），支持 VLESS / SS 双协议档案，另有 200GB/500GB 一次性不限时流量包。',
    highlights: ['IEPL 专线', 'VLESS + SS 兼容', '2 年+稳定运营', '500G 不限时 ¥468'],
    audience: ['多客户端兼容用户', '按月灵活订阅党'],
    pros: [
      '兼顾 VLESS 与 Shadowsocks，软路由与移动端兼容性好',
      '500GB 不限时包仅 ¥468，在大容量不限时档位中定价具备优势',
      '2024 年 8 月稳定运营至今，月付支持 8 折券 sd88',
    ],
    cons: [
      '8 折券 sd88 仅限月付使用，年付无额外券',
      '缺少 100GB 以下的小额一次性备用包',
    ],
    plans: [
      { name: '限时钜惠小包', monthlyGB: 60, annualPrice: 96, isAnnualOnly: true, note: '每 30 天刷新，约 ¥8.00/月' },
      { name: '闪电鼠·性价版', monthlyGB: 100, monthlyPrice: 19.88, quarterlyPrice: 54, halfYearPrice: 101, annualPrice: 188 },
      { name: '闪电鼠·进阶版', monthlyGB: 150, monthlyPrice: 24.88, quarterlyPrice: 67, halfYearPrice: 127, annualPrice: 238 },
      { name: '闪电鼠·疾速版', monthlyGB: 250, monthlyPrice: 38.88, quarterlyPrice: 108, halfYearPrice: 204, annualPrice: 384 },
      { name: '闪电鼠·雷霆版', monthlyGB: 500, monthlyPrice: 68.88, quarterlyPrice: 189, halfYearPrice: 357, annualPrice: 672 },
    ],
    oneTimePacks: [
      { name: '闪电鼠·专线独享 (200G)', totalGB: 200, price: 198, validity: '一次性不限时，不按月重置' },
      { name: '闪电鼠·专线独享 (500G)', totalGB: 500, price: 468, validity: '一次性不限时，不按月重置' },
    ],
  },
  {
    rank: 6,
    slug: 'huanqiuti',
    name: '环球梯',
    tier: 'S',
    founded: '2025-01',
    foundedYear: 2025,
    verifiedAt: VERIFIED_DATE,
    lineType: 'IEPL 专线',
    lineBadges: ['IEPL'],
    protocols: ['VLESS'],
    hasTrojan: false,
    hasVless: true,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 19,
    annualMonthlyAvg: 8.0,
    bestPricePerGB: 0.087,
    maxMonthlyGB: 1200,
    hasOneTimePack: true,
    score: 92.1,
    coupon: {
      code: 'HQ66',
      discountLabel: '8 折优惠券',
      scope: '周期套餐适用',
      iosCode: 'hqt',
    },
    iosCode: 'hqt',
    officialUrl: 'https://fugui0077.huanqiutiaff.com/#/?code=rJyQn4xG',
    summary:
      '环球梯覆盖 ¥96/年学生套餐至 1.2TB 极客版（月付 ¥19 起，8 折券 HQ66），并提供 30GB 永久备用包（¥39）及 80GB/400GB/1TB 按量流量包。',
    highlights: ['¥39 永久备用包', '1.2TB 极客大流量', '月付 ¥19 起', '8 折券 HQ66'],
    audience: ['学生党与极客大流量用户', '寻找低价永久备用机场用户'],
    pros: [
      '套餐矩阵极全，从 ¥39 永久 30GB 备用包到 1.2TB/月极客版全覆盖',
      '常规月付 ¥19 起（110GB/月），叠加 HQ66 8 折券性价比极高',
      '提供 1TB 长效不限时海量包（¥688），折合 ¥0.688/GB',
    ],
    cons: [
      '80GB 与 400GB 按量包为 365 天有效期，购买时需注意区分永久包',
    ],
    plans: [
      { name: '环球学生套餐', monthlyGB: 60, annualPrice: 96, isAnnualOnly: true, note: '约 ¥8.00/月' },
      { name: '环球轻享', monthlyGB: 110, monthlyPrice: 19, quarterlyPrice: 54, halfYearPrice: 102, annualPrice: 188 },
      { name: '环球畅享', monthlyGB: 200, monthlyPrice: 29, quarterlyPrice: 82, halfYearPrice: 156, annualPrice: 288 },
      { name: '环球畅游', monthlyGB: 280, monthlyPrice: 39, quarterlyPrice: 111, halfYearPrice: 210, annualPrice: 378 },
      { name: '环球进阶', monthlyGB: 420, monthlyPrice: 52, quarterlyPrice: 148, halfYearPrice: 280, annualPrice: 508 },
      { name: '环球尊享', monthlyGB: 600, monthlyPrice: 69, quarterlyPrice: 196, halfYearPrice: 372, annualPrice: 678 },
      { name: '环球极客', monthlyGB: 1200, monthlyPrice: 128, quarterlyPrice: 365, halfYearPrice: 690, annualPrice: 1250 },
    ],
    oneTimePacks: [
      { name: '环球备用包', totalGB: 30, price: 39, validity: '永久有效' },
      { name: '环球随行包', totalGB: 80, price: 86, validity: '购买日起 365 天内有效' },
      { name: '环球灵活包', totalGB: 400, price: 299, validity: '购买日起 365 天内有效' },
      { name: '环球海量包', totalGB: 1000, price: 688, validity: '长效不限时，无固定到期周期' },
    ],
  },
  {
    rank: 7,
    slug: 'jilianyun',
    name: '极连云',
    tier: 'A',
    founded: '2024-10',
    foundedYear: 2024,
    verifiedAt: VERIFIED_DATE,
    lineType: '全 IPLC 专线',
    lineBadges: ['IPLC', '原生IP'],
    protocols: ['Trojan', 'Shadowsocks'],
    hasTrojan: true,
    hasVless: false,
    hasSS: true,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: null,
    annualMonthlyAvg: null,
    bestPricePerGB: null,
    maxMonthlyGB: 0,
    hasOneTimePack: false,
    score: 90.8,
    officialUrl: 'https://haozevpn.jlyvipaff.com/#/?code=hoh0D6cM',
    summary:
      '极连云采用全 IPLC 专线接入，最高提供 2.5Gbps 速率，全节点 x1 倍率且不限设备数，支持 Trojan/SS 双协议，原生 IP 解锁主流流媒体及 ChatGPT、TikTok。',
    highlights: ['全 IPLC 专线', '2.5Gbps 峰值带宽', 'Trojan 原生协议', '原生 IP 全解锁'],
    audience: ['流媒体与 TikTok 运营', '偏爱 Trojan 协议的专线用户'],
    pros: [
      '全 IPLC 专线接入，最高 2.5Gbps 速率，大文件与 4K 秒开',
      '支持 Trojan + Shadowsocks 协议，全节点 x1 倍率不虚标',
      '原生 IP 解锁 Netflix、Disney+、ChatGPT 与 TikTok',
    ],
    cons: [
      '官网套餐档位随活动动态调整，下单前需在官网控制台核对实时价格',
      '暂无公开通用折扣码',
    ],
    plans: [],
    oneTimePacks: [],
  },
  {
    rank: 8,
    slug: 'guangsuyun',
    name: '光速云',
    tier: 'A',
    founded: '2025-03',
    foundedYear: 2025,
    verifiedAt: VERIFIED_DATE,
    lineType: 'IEPL 专线 / 企业级内网专线',
    lineBadges: ['IEPL', '原生IP'],
    protocols: ['Trojan', 'Shadowsocks', 'VLESS'],
    hasTrojan: true,
    hasVless: true,
    hasSS: true,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 25,
    annualMonthlyAvg: 8.25,
    bestPricePerGB: 0.089,
    maxMonthlyGB: 938,
    hasOneTimePack: true,
    score: 90.4,
    officialUrl: 'https://j98j.gsyvipaff.com/#/?code=9506F5Sq',
    summary:
      '光速云提供轻量 B 版（¥99/年，69GB/月）与极速 A 版起月付套餐（¥25/月，168GB），另设致敬斯诺克 147 永久 C 套餐（¥147 一次性 247GB）及原生家宽 IP 定制档。',
    highlights: ['¥147/247GB 永久包', '全协议支持', '静态原生家宽定制', '全节点 x1 倍率'],
    audience: ['性价比永久流量包玩家', '需要原生家宽 IP 的跨境电商/社媒用户'],
    pros: [
      '致敬斯诺克 147 永久包（247GB / ¥147）折合 ¥0.595/GB，性价比极高',
      '同时覆盖 Trojan / SS / VLESS，且提供纯净静态原生家宽 IP 定制档',
      '年付极速 A 版折合 ¥14.92/月（168GB/月），中大流量单价优秀',
    ],
    cons: [
      '年付特惠与永久 147 套餐均不参与额外折扣',
      '无 20 元以下月付入门档',
    ],
    plans: [
      { name: '光速云·轻量B版', monthlyGB: 69, annualPrice: 99, isAnnualOnly: true, note: '每 30 天刷新，不打折，约 ¥8.25/月' },
      { name: '光速云·极速A版', monthlyGB: 168, monthlyPrice: 25, quarterlyPrice: 74, halfYearPrice: 94, annualPrice: 179 },
      { name: '光速云·流光C版', monthlyGB: 268, monthlyPrice: 34, quarterlyPrice: 96, halfYearPrice: 147, annualPrice: 249 },
      { name: '光速云·量子B版', monthlyGB: 568, monthlyPrice: 68, quarterlyPrice: 198, halfYearPrice: 375, annualPrice: 667 },
      { name: '光速云·无界A版', monthlyGB: 938, monthlyPrice: 138, quarterlyPrice: 398, halfYearPrice: 567, annualPrice: 998 },
      { name: '光速云·定制套餐', monthlyGB: 500, monthlyPrice: 680, isCustom: true, note: '纯净静态原生家宽 IP' },
    ],
    oneTimePacks: [
      { name: '致敬斯诺克147永久C套餐', totalGB: 247, price: 147, validity: '永久不过期，全节点 x1，不限设备' },
    ],
  },
  {
    rank: 9,
    slug: 'feiv',
    name: '飞V',
    alias: 'FlyV',
    tier: 'A',
    founded: '2024-03',
    foundedYear: 2024,
    verifiedAt: VERIFIED_DATE,
    lineType: 'IEPL 专线 + BGP Anycast 多线调度',
    lineBadges: ['IEPL', 'BGP', '原生IP'],
    protocols: ['QUIC / HTTP/3 专线', '主流代理协议'],
    hasTrojan: false,
    hasVless: false,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 25,
    annualMonthlyAvg: 8.25,
    bestPricePerGB: 0.09,
    maxMonthlyGB: 1800,
    hasOneTimePack: false,
    score: 89.6,
    officialUrl: 'https://cola.flyvaff.com/#/register/?code=gxmUajhy',
    summary:
      '飞V（FlyV）自 2024 年 3 月运营，提供年付轻量版（¥99/年，65GB/月）至 1.8TB 商业方案及 ¥680/月原生 IP 独享黄金专线，全档位不限速、不限设备。',
    highlights: ['2024-03 老牌稳定', 'BGP Anycast 调度', '1.8TB 商业大流量', '原生 IP 独享专线'],
    audience: ['追求老牌稳定性的个人/团队', '月均 1TB+ 商业级大流量用户'],
    pros: [
      '2024 年 3 月上线，为全库上线最早的老牌服务商之一',
      'IEPL + BGP Anycast 多线调度，最高 1.8TB/月商业档满足团队需求',
      '全档位不限速、不限设备数',
    ],
    cons: [
      '未提供一次性不限时流量包',
      '暂无公开通用折扣码',
    ],
    plans: [
      { name: 'FlyV 年付标准轻量版', monthlyGB: 65, annualPrice: 99, isAnnualOnly: true, note: '不限速，不限设备，约 ¥8.25/月' },
      { name: 'FlyV 入门方案', monthlyGB: 150, monthlyPrice: 25, quarterlyPrice: 71.25, halfYearPrice: 135, annualPrice: 255 },
      { name: 'FlyV 进阶方案', monthlyGB: 380, monthlyPrice: 50, quarterlyPrice: 142.5, halfYearPrice: 270, annualPrice: 510 },
      { name: 'FlyV 高端方案', monthlyGB: 800, monthlyPrice: 110, quarterlyPrice: 313.5, halfYearPrice: 594, annualPrice: 1122 },
      { name: 'FlyV 商业方案', monthlyGB: 1800, monthlyPrice: 190, quarterlyPrice: 541.5, halfYearPrice: 1026, annualPrice: 1938 },
      { name: '原生IP·独享黄金专线', monthlyGB: 500, monthlyPrice: 680, isCustom: true, note: '原生 IP 独享专线' },
    ],
    oneTimePacks: [],
  },
  {
    rank: 10,
    slug: 'lingdongyun',
    name: '灵动云',
    tier: 'A',
    founded: '2025-05',
    foundedYear: 2025,
    verifiedAt: VERIFIED_DATE,
    lineType: '专线接入',
    lineBadges: ['IEPL'],
    protocols: ['Trojan'],
    hasTrojan: true,
    hasVless: false,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 20,
    annualMonthlyAvg: 8.25,
    bestPricePerGB: 0.102,
    maxMonthlyGB: 1500,
    hasOneTimePack: false,
    score: 88.9,
    officialUrl: 'https://fugui.lingdongaff.com/#/?code=lyfEXnqR',
    summary:
      '灵动云采用纯 Trojan 专线架构，提供灵动·穿云年付特惠（¥99/年，70GB/月）与 ¥20 起多档周期套餐，最高支持 1.5TB 凌霄版与 ¥680/月至尊私人定制。',
    highlights: ['原生 Trojan 协议', '¥99/年 70GB/月', '¥20 亲民月付', '1.5TB 超大流量'],
    audience: ['Trojan 协议偏好者', '20 元档亲民月付用户'],
    pros: [
      '原生 Trojan 协议抗封锁能力强，全节点 1.0 倍率且不限设备',
      '年付穿云版给到 70GB/月（¥99/年），高于同价位常见的 60GB',
      '最高支持 1.5TB/月凌霄版与独立公网 IP 定制',
    ],
    cons: [
      '无一次性不限时流量包',
      '暂无公开折扣码',
    ],
    plans: [
      { name: '灵动·穿云', monthlyGB: 70, annualPrice: 99, isAnnualOnly: true, note: '每 30 天刷新，不限速不限设备，约 ¥8.25/月' },
      { name: '灵动·拂风', monthlyGB: 100, monthlyPrice: 20, quarterlyPrice: 57, halfYearPrice: 108, annualPrice: 204 },
      { name: '灵动·驭浪', monthlyGB: 300, monthlyPrice: 50, quarterlyPrice: 142.5, halfYearPrice: 270, annualPrice: 510 },
      { name: '灵动·破晓', monthlyGB: 700, monthlyPrice: 100, quarterlyPrice: 285, halfYearPrice: 540, annualPrice: 1020 },
      { name: '灵动·凌霄', monthlyGB: 1500, monthlyPrice: 180, quarterlyPrice: 513, halfYearPrice: 972, annualPrice: 1836 },
      { name: '灵动云·至尊私人定制', monthlyGB: 500, monthlyPrice: 680, isCustom: true, note: '独立带宽、专属公网 IP' },
    ],
    oneTimePacks: [],
  },
  {
    rank: 11,
    slug: 'shanyue',
    name: '闪跃',
    tier: 'A',
    founded: '2024-09',
    foundedYear: 2024,
    verifiedAt: VERIFIED_DATE,
    lineType: '全 IPLC 纯专线',
    lineBadges: ['IPLC'],
    protocols: ['通用订阅（协议未公开）'],
    hasTrojan: false,
    hasVless: false,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 24,
    annualMonthlyAvg: 8.0,
    bestPricePerGB: 0.11,
    maxMonthlyGB: 1000,
    hasOneTimePack: false,
    score: 88.4,
    officialUrl: 'https://fugui0077.flashleapaff.com/#/?code=BrzXbgLG',
    summary:
      '闪跃为全 IPLC 纯专线架构，提供 ¥96/年（60GB/月）与 ¥180/年高配年付版（120GB/月），周期套餐月付 ¥24 起，最高 1TB 跃迁版，全节点 x1 倍率。',
    highlights: ['全 IPLC 纯专线', '双档年付特惠', '最高 1TB/月', '全节点 x1 倍率'],
    audience: ['IPLC 专线刚需用户', '月均 120GB 年付党'],
    pros: [
      '全 IPLC 纯专线架构，跨网延迟低、晚高峰稳定性佳',
      '少见的双档特惠年付（60GB ¥96/年 与 120GB ¥180/年）',
      '全节点 x1 倍率，不限同时在线设备',
    ],
    cons: [
      '未公开具体传输协议，且暂无不限时按量包',
    ],
    plans: [
      { name: '闪跃年付版', monthlyGB: 60, annualPrice: 96, isAnnualOnly: true, note: '约 ¥8.00/月，全节点 x1 倍率' },
      { name: '闪跃年付版（高）', monthlyGB: 120, annualPrice: 180, isAnnualOnly: true, note: '约 ¥15.00/月，全节点 x1 倍率' },
      { name: '闪动 (Flicker)', monthlyGB: 150, monthlyPrice: 24, quarterlyPrice: 64, halfYearPrice: 122, annualPrice: 230 },
      { name: '飞跃 (Leap)', monthlyGB: 300, monthlyPrice: 44, quarterlyPrice: 118, halfYearPrice: 224, annualPrice: 422 },
      { name: '瞬移 (Teleport)', monthlyGB: 600, monthlyPrice: 84, quarterlyPrice: 226, halfYearPrice: 428, annualPrice: 806 },
      { name: '跃迁 (Warp)', monthlyGB: 1000, monthlyPrice: 134, quarterlyPrice: 369, halfYearPrice: 698, annualPrice: 1315 },
    ],
    oneTimePacks: [],
  },
  {
    rank: 12,
    slug: 'yinxingren',
    name: '隐形人',
    tier: 'B',
    founded: '2024-12',
    foundedYear: 2024,
    verifiedAt: VERIFIED_DATE,
    lineType: '全链路专线架构 + 云端多路智能优化',
    lineBadges: ['IEPL', '原生IP'],
    protocols: ['通用订阅（协议未公开）'],
    hasTrojan: false,
    hasVless: false,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 24,
    annualMonthlyAvg: 9.08,
    bestPricePerGB: 0.098,
    maxMonthlyGB: 1600,
    hasOneTimePack: false,
    score: 87.2,
    officialUrl: 'https://lw.invisibleaff.com/#/?code=q3MyIwlR',
    summary:
      '隐形人采用云端多路智能优化与全链路专线架构，提供 ¥109/年（80GB/月）星耀风暴年付档与 144GB–1.6TB 多档周期套餐，全节点 1x 倍率且原生 IP 解锁流媒体与 AI。',
    highlights: ['80GB/月年付档', '1.6TB 钻石穹顶', '原生 IP AI 解锁', '全节点 1x 倍率'],
    audience: ['流媒体与 AI 工具用户', '高流量重度消耗群体'],
    pros: [
      '年付星耀风暴给到 80GB/月（¥109/年，约 ¥9.08/月）',
      '原生 IP 解锁主流流媒体与 AI 工具，全节点 1x 计费倍率',
      '最高 1.6TB/月钻石穹顶档，折合单价低于 ¥0.10/GB',
    ],
    cons: [
      '无不限时按量包，也暂无公开折扣券',
    ],
    plans: [
      { name: '星耀风暴 365天不熄', monthlyGB: 80, annualPrice: 109, isAnnualOnly: true, note: '约 ¥9.08/月，每 30 天刷新，不限设备' },
      { name: '隐形人 白银纪元', monthlyGB: 144, monthlyPrice: 24, quarterlyPrice: 68.4, halfYearPrice: 129.6, annualPrice: 244.8 },
      { name: '隐形人 黄金序列', monthlyGB: 360, monthlyPrice: 48, quarterlyPrice: 136.8, halfYearPrice: 259.2, annualPrice: 489.6 },
      { name: '隐形人 铂金至臻', monthlyGB: 750, monthlyPrice: 105, quarterlyPrice: 299.25, halfYearPrice: 567, annualPrice: 1071 },
      { name: '隐形人 钻石穹顶', monthlyGB: 1600, monthlyPrice: 185, quarterlyPrice: 527.25, halfYearPrice: 999, annualPrice: 1887 },
      { name: '王者定制版', monthlyGB: 500, monthlyPrice: 680, isCustom: true, note: '独立带宽' },
    ],
    oneTimePacks: [],
  },
  {
    rank: 13,
    slug: 'tiziyun',
    name: '梯子云',
    tier: 'B',
    founded: '2025-02',
    foundedYear: 2025,
    verifiedAt: VERIFIED_DATE,
    lineType: 'BGP 三网优化 + IEPL 专线',
    lineBadges: ['IEPL', 'BGP'],
    protocols: ['VLESS'],
    hasTrojan: false,
    hasVless: true,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 25,
    annualMonthlyAvg: 7.42,
    bestPricePerGB: 0.101,
    maxMonthlyGB: 1600,
    hasOneTimePack: false,
    score: 86.8,
    officialUrl: 'https://hz.ladderaff.com/#/?code=oPXkik7l',
    summary:
      '梯子云采用 BGP 三网优化 + IEPL 专线与 VLESS 协议，拥有全库最低价 ¥89/年（约 ¥7.42/月，60GB/月）年度保活方案，深度适配 ChatGPT、Claude 与 4K/8K 流媒体。',
    highlights: ['全库最低 ¥89/年', 'BGP 三网 + IEPL', 'VLESS 协议', 'AI & 8K 流媒体适配'],
    audience: ['极致低价年付党', 'ChatGPT / Claude 日常办公用户'],
    pros: [
      '天梯随行年度保活方案仅 ¥89/年（折合 ¥7.42/月），全库年付门槛最低',
      'BGP 三网优化 + IEPL 专线，移动/联通/电信跨网体验均衡',
      '深度适配 ChatGPT、Claude 与 4K/8K 流媒体，最高支持 1.6TB/月',
    ],
    cons: [
      '常规月付 ¥25 起步（125GB/月），无不限时按量包',
    ],
    plans: [
      { name: '天梯随行·年度保活方案', monthlyGB: 60, annualPrice: 89, isAnnualOnly: true, note: '约 ¥7.42/月，自动刷新，不限设备' },
      { name: '初阶网络·基础视界', monthlyGB: 125, monthlyPrice: 25, quarterlyPrice: 71.25, halfYearPrice: 135, annualPrice: 255 },
      { name: '中阶加速·极清多线', monthlyGB: 350, monthlyPrice: 60, quarterlyPrice: 171, halfYearPrice: 324, annualPrice: 612 },
      { name: '高阶专线·全球智联', monthlyGB: 750, monthlyPrice: 110, quarterlyPrice: 313.5, halfYearPrice: 594, annualPrice: 1122 },
      { name: '顶阶商业·全球骨干', monthlyGB: 1600, monthlyPrice: 190, quarterlyPrice: 541.5, halfYearPrice: 1026, annualPrice: 1938 },
      { name: '云端独享·私人定制专线', monthlyGB: 500, monthlyPrice: 680, isCustom: true, note: '独立带宽、独享公网 IP' },
    ],
    oneTimePacks: [],
  },
  {
    rank: 14,
    slug: 'muguang',
    name: '幕光加速',
    alias: '暮光加速 / TwiLightNetwork',
    tier: 'B',
    founded: '2025-06',
    foundedYear: 2025,
    verifiedAt: VERIFIED_DATE,
    lineType: 'BGP 多线智能调度 + 专线级出口',
    lineBadges: ['BGP'],
    protocols: ['Shadowsocks'],
    hasTrojan: false,
    hasVless: false,
    hasSS: true,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 20,
    annualMonthlyAvg: 9.08,
    bestPricePerGB: 0.102,
    maxMonthlyGB: 1500,
    hasOneTimePack: false,
    score: 86.2,
    coupon: {
      code: 'mm88',
      discountLabel: '新人 8 折优惠',
      scope: '新用户下单适用',
      iosCode: 'mgjs',
    },
    iosCode: 'mgjs',
    officialUrl: 'https://njn.twilightaff.com/#/?code=2bnmMa6o',
    summary:
      '幕光加速（暮光 / TwiLightNetwork）采用 BGP 多线智能调度与 Shadowsocks 协议，基础版 ¥20/月（120GB），支持新人 8 折券 mm88，全节点 1x 倍率。',
    highlights: ['新人 8 折券 mm88', '¥20/月 120GB', 'SS 协议高兼容', '1.5TB 至尊版'],
    audience: ['20 元内月付入门用户', '需要 Shadowsocks 协议的软路由用户'],
    pros: [
      '基础版 ¥20/月给到 120GB，叠加新人 8 折券 mm88 首月仅 ¥16',
      'Shadowsocks 协议对各类路由器与轻量设备兼容极佳',
      '支持流媒体全解锁及 ChatGPT/Claude 等 AI 工具',
    ],
    cons: [
      '年付轻量版 ¥109/年略高于 ¥96/年阵营',
      '无不限时一次性流量包',
    ],
    plans: [
      { name: '暮光·年付轻量版', monthlyGB: 70, annualPrice: 109, isAnnualOnly: true, note: '每 30 天刷新，x1 倍率，不限设备' },
      { name: '暮光·基础版', monthlyGB: 120, monthlyPrice: 20, quarterlyPrice: 57, halfYearPrice: 103, annualPrice: 204 },
      { name: '暮光·标准版', monthlyGB: 240, monthlyPrice: 40, quarterlyPrice: 114, halfYearPrice: 216, annualPrice: 408 },
      { name: '暮光·旗舰版', monthlyGB: 700, monthlyPrice: 100, quarterlyPrice: 285, halfYearPrice: 540, annualPrice: 1020 },
      { name: '暮光·至尊版', monthlyGB: 1500, monthlyPrice: 180, quarterlyPrice: 513, halfYearPrice: 972, annualPrice: 1836 },
      { name: '独享私人定制节点', monthlyGB: 500, monthlyPrice: 680, isCustom: true, note: '独立带宽、独立公网 IP' },
    ],
    oneTimePacks: [],
  },
  {
    rank: 15,
    slug: 'langwang',
    name: '浪网',
    alias: 'WaveNet',
    tier: 'B',
    founded: '2025-04',
    foundedYear: 2025,
    verifiedAt: VERIFIED_DATE,
    lineType: 'BGP 多线智能调度 + 纯专线出口',
    lineBadges: ['IEPL', 'BGP'],
    protocols: ['VLESS'],
    hasTrojan: false,
    hasVless: true,
    hasSS: false,
    deviceLimit: '不限设备数',
    payments: ['支付宝', '微信', 'USDT'],
    clients: '自研客户端 + 通用订阅（Clash / Shadowrocket / sing-box）',
    entryMonthlyPrice: 30,
    annualMonthlyAvg: 9.92,
    bestPricePerGB: 0.085,
    maxMonthlyGB: 2000,
    hasOneTimePack: false,
    score: 85.9,
    coupon: {
      code: 'lw888',
      discountLabel: '新人首单 6 折（首月 ¥18）',
      scope: '新用户首单专享 6 折',
      iosCode: 'lw3',
    },
    iosCode: 'lw3',
    officialUrl: 'https://sa.wavenetaff.com/#/?code=S0kSlULT',
    summary:
      'WaveNet 浪网主打 BGP 多线智能调度与纯专线出口，新人首单 6 折券 lw888（入门首月仅 ¥18），最高提供 2.0TB/月商业大流量档与 ¥680 独立公网 IP 定制包。',
    highlights: ['新人首单 6 折 lw888', '全库最大 2.0TB/月', 'BGP + 纯专线出口', 'VLESS 协议'],
    audience: ['首月 6 折低价尝鲜用户', '2TB 级超大流量团队/工作室'],
    pros: [
      '新人首单 6 折券 lw888 为全库最高折扣力度，入门档首月仅 ¥18',
      '商业档高达 2.0TB/月（¥200/月），大流量边际单价低至 ¥0.085/GB',
      '全节点 1x 计费倍率，不限在线设备数',
    ],
    cons: [
      '续费原价入门月付 ¥30 起，偏向中大流量用户',
      '无不限时一次性流量包',
    ],
    plans: [
      { name: '浪网 年付标准', monthlyGB: 80, annualPrice: 119, isAnnualOnly: true, note: '约 ¥9.92/月，每 30 天刷新，x1 倍率' },
      { name: '浪网 入门', monthlyGB: 150, monthlyPrice: 30, quarterlyPrice: 85.5, halfYearPrice: 162, annualPrice: 306 },
      { name: '浪网 进阶', monthlyGB: 400, monthlyPrice: 70, quarterlyPrice: 199.5, halfYearPrice: 378, annualPrice: 714 },
      { name: '浪网 高端', monthlyGB: 800, monthlyPrice: 120, quarterlyPrice: 342, halfYearPrice: 648, annualPrice: 1224 },
      { name: '浪网 商业', monthlyGB: 2000, monthlyPrice: 200, quarterlyPrice: 570, halfYearPrice: 1080, annualPrice: 2040 },
      { name: '浪网 定制线路包', monthlyGB: 500, monthlyPrice: 680, isCustom: true, note: '独享带宽、独立公网 IP' },
    ],
    oneTimePacks: [],
  },
];

export function getProviderBySlug(slug: string): Provider | undefined {
  return PROVIDERS.find((p) => p.slug === slug);
}

export function getTotalPlanCount(): number {
  return PROVIDERS.reduce((sum, p) => sum + p.plans.length + p.oneTimePacks.length, 0);
}

export function getProvidersWithCoupons(): Provider[] {
  return PROVIDERS.filter((p) => Boolean(p.coupon));
}

export function getPopularComparePairs(): Array<{ pair: string; a: Provider; b: Provider; label: string }> {
  const pairSlugs: Array<[string, string]> = [
    ['shenxing-jiasu', 'dalaoyun'],
    ['shenxing-jiasu', 'yunjiexian'],
    ['shenxing-jiasu', 'huanqiuti'],
    ['dalaoyun', 'liulianyun'],
    ['dalaoyun', 'shandianshu'],
    ['guangsuyun', 'jilianyun'],
    ['guangsuyun', 'feiv'],
    ['lingdongyun', 'tiziyun'],
    ['muguang', 'langwang'],
    ['shanyue', 'yinxingren'],
  ];

  return pairSlugs
    .map(([slugA, slugB]) => {
      const a = getProviderBySlug(slugA);
      const b = getProviderBySlug(slugB);
      if (!a || !b) return null;
      return {
        pair: `${a.slug}-vs-${b.slug}`,
        a,
        b,
        label: `${a.name} vs ${b.name}`,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);
}
