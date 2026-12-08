import { PROVIDERS, type Provider } from './providers';

export type CategoryGroup = 'budget' | 'line' | 'scene';

export interface CategoryMeta {
  slug: string;
  navLabel: string;
  group: CategoryGroup;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  badge?: string;
  filter: (p: Provider) => boolean;
  sort: (a: Provider, b: Provider) => number;
}

const byScoreDesc = (a: Provider, b: Provider) => b.score - a.score;
const byAnnualAvgAsc = (a: Provider, b: Provider) =>
  (a.annualMonthlyAvg ?? 999) - (b.annualMonthlyAvg ?? 999) || b.score - a.score;
const byEntryMonthlyAsc = (a: Provider, b: Provider) =>
  (a.entryMonthlyPrice ?? 999) - (b.entryMonthlyPrice ?? 999) || b.score - a.score;
const byUnitPriceAsc = (a: Provider, b: Provider) =>
  (a.bestPricePerGB ?? 999) - (b.bestPricePerGB ?? 999) || b.score - a.score;
const byFoundedAsc = (a: Provider, b: Provider) =>
  a.founded.localeCompare(b.founded) || b.score - a.score;

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'under-10-cny',
    navLabel: '10元以下极致低价榜',
    group: 'budget',
    badge: '省钱',
    seoTitle: '2027 10元以下便宜机场推荐：年付折合月均 ¥7.42 起实测榜',
    metaDescription:
      '筛选年付折合月均低于 10 元的高性价比专线机场，对比梯子云、神行加速、大佬云、云界线等 60GB–80GB/月轻量档位。',
    h1: '10 元以下极致低价机场榜（年付折合月均）',
    intro:
      '本榜仅收录年付折合月均 ≤ ¥10 的正规专线服务商，重点核验每月流量重置规则、1x 计费倍率与不限设备政策，拒绝低价限速陷阱。',
    filter: (p) => p.annualMonthlyAvg !== null && p.annualMonthlyAvg <= 10,
    sort: byAnnualAvgAsc,
  },
  {
    slug: 'under-20-monthly',
    navLabel: '20元内亲民月付榜',
    group: 'budget',
    seoTitle: '2027 20元以内月付机场推荐：低门槛按月试错优选',
    metaDescription:
      '汇总常规月付 ¥20 以内的 IEPL 专线与 BGP 机场，含神行加速、环球梯、大佬云、云界线、闪电鼠、灵动云与幕光加速，附 8 折优惠码。',
    h1: '20 元内亲民月付机场榜',
    intro:
      '适合不想一次性绑定年付、希望按月灵活试错的用户。本榜筛选标准月付 ≤ ¥20 且提供 100GB+/月流量的主力档位。',
    filter: (p) => p.entryMonthlyPrice !== null && p.entryMonthlyPrice <= 20,
    sort: byEntryMonthlyAsc,
  },
  {
    slug: 'under-100-annual',
    navLabel: '100元内高性价比年付榜',
    group: 'budget',
    badge: '热门',
    seoTitle: '2027 100元以内年付机场推荐：¥89–¥99/年专线实测排行',
    metaDescription:
      '精选年付总价不超过 100 元的专线机场，涵盖 ¥89/年梯子云、¥96/年神行/大佬云/云界线及 ¥99/年光速云/飞V/灵动云。',
    h1: '100 元内高性价比年付机场榜',
    intro:
      '每年不到百元即可拥有 60GB–70GB/月（每 30 天刷新）的专线节点，非常适合轻量办公、学术检索、ChatGPT 日常问答或作为备用主力。',
    filter: (p) => p.plans.some((pl) => pl.annualPrice !== undefined && pl.annualPrice <= 100),
    sort: byAnnualAvgAsc,
  },
  {
    slug: 'one-time-traffic',
    navLabel: '不限时一次性流量包榜',
    group: 'budget',
    badge: '备用首选',
    seoTitle: '2027 不限时按量流量包机场推荐：永久有效不重置榜单',
    metaDescription:
      '对比支持一次性不限时流量包的专线机场：神行加速、大佬云、榴莲云、云界线、闪电鼠、环球梯与光速云 147 永久包。',
    h1: '不限时一次性流量包机场榜',
    intro:
      '流量用完即止、不按月清零。适合低频出海、出差应急或搭配主力月付机场作为双线路灾备。',
    filter: (p) => p.hasOneTimePack,
    sort: byScoreDesc,
  },
  {
    slug: 'high-traffic-300gb',
    navLabel: '300GB+ 大流量高配榜',
    group: 'budget',
    seoTitle: '2027 300GB–2TB 大流量机场推荐：按单位 GB 单价排序',
    metaDescription:
      '面向 4K/8K 流媒体、远程开发与多设备家庭共享的大流量机场排行，按最优元/GB 边际单价精准对比。',
    h1: '300GB+ 大流量高配机场榜（按单 GB 成本排序）',
    intro:
      '针对月均流量消耗超过 300GB 的重度用户，本榜按最优边际单价（元/GB）排序，涵盖最高 2.0TB/月商业档位。',
    filter: (p) => p.maxMonthlyGB >= 300,
    sort: byUnitPriceAsc,
  },
  {
    slug: 'iepl-iplc-dedicated',
    navLabel: 'IEPL/IPLC 专线榜',
    group: 'line',
    badge: '低延迟',
    seoTitle: '2027 IEPL / IPLC 纯专线机场排行榜：晚高峰不丢包实测',
    metaDescription:
      '精选采用 IEPL 内网专线与全 IPLC 专线的机场服务商，对比神行加速、大佬云、极连云、闪跃等核心延迟与性价比。',
    h1: 'IEPL / IPLC 专线机场榜',
    intro:
      '专线架构通过国内多入口直连跨境内网，绕开公网拥堵路由，是晚高峰 20:00–23:30 保持低延迟与高可用的核心保障。',
    filter: (p) => p.lineBadges.includes('IEPL') || p.lineBadges.includes('IPLC'),
    sort: byScoreDesc,
  },
  {
    slug: 'trojan-protocol',
    navLabel: 'Trojan 原生协议榜',
    group: 'line',
    seoTitle: '2027 Trojan 协议机场推荐：高伪装抗封锁专线合集',
    metaDescription:
      '收录原生支持 Trojan 协议的专线机场，包括极连云、光速云与灵动云，适合对 TLS 伪装与客户端兼容性有高要求的用户。',
    h1: 'Trojan 原生协议机场榜',
    intro:
      'Trojan 协议基于标准 TLS 加密流量特征，在复杂网络环境下具备出色的隐蔽性与软路由兼容性。',
    filter: (p) => p.hasTrojan,
    sort: byScoreDesc,
  },
  {
    slug: 'vless-protocol',
    navLabel: 'VLESS 协议专线榜',
    group: 'line',
    seoTitle: '2027 VLESS 协议机场推荐：新一代轻量高性能专线',
    metaDescription:
      '精选支持 VLESS 协议的 IEPL 专线机场，含神行加速、大佬云、云界线、闪电鼠、环球梯、光速云、梯子云与浪网。',
    h1: 'VLESS 协议专线机场榜',
    intro:
      'VLESS 协议精简了冗余加密开销，在移动端（Shadowrocket / Clash Verge Rev / sing-box）上具备更低耗电与更高吞吐。',
    filter: (p) => p.hasVless,
    sort: byScoreDesc,
  },
  {
    slug: 'veteran-stable',
    navLabel: '2年以上老牌稳定榜',
    group: 'line',
    seoTitle: '2027 运营超 2 年老牌稳定机场排行：拒绝跑路风险',
    metaDescription:
      '按开业上线时间排序，严选 2024 年上线且持续稳定运营至今的老牌专线机场：飞V、云界线、大佬云、闪电鼠、闪跃、极连云等。',
    h1: '2 年以上老牌稳定机场榜',
    intro:
      '本榜按开业时间从早到晚排序，优先展示经历过多轮网络波动周期仍保持稳定更新的 2024 年级老牌服务商。',
    filter: (p) => p.foundedYear <= 2024,
    sort: byFoundedAsc,
  },
  {
    slug: 'backup-airport',
    navLabel: '备用机场搭配方案',
    group: 'line',
    seoTitle: '2027 备用机场推荐与主备搭配方案：¥39 永久包起',
    metaDescription:
      '如何用最低成本配置双专线灾备？推荐支持不限时流量包或百元内年付的优质备用机场。',
    h1: '备用机场搭配方案榜',
    intro:
      '建议“主力周期专线 + 异构协议/线路的不限时备用包”双线组合。本榜精选低门槛一次性流量包与 ¥89–¥96 年付保活方案。',
    filter: (p) => p.hasOneTimePack || (p.annualMonthlyAvg !== null && p.annualMonthlyAvg <= 8.5),
    sort: byScoreDesc,
  },
  {
    slug: 'native-ip-ai-streaming',
    navLabel: '原生 IP 与 AI/流媒体解锁榜',
    group: 'scene',
    seoTitle: '2027 原生 IP 机场推荐：ChatGPT / Claude / Netflix / TikTok 解锁',
    metaDescription:
      '汇总提供原生 IP 或静态原生家宽定制的专线机场，满足 ChatGPT、Claude、TikTok 运营及 4K 流媒体全解锁需求。',
    h1: '原生 IP 与 AI / 流媒体解锁榜',
    intro:
      '精选具备原生 IP 出口或提供纯净静态原生家宽 IP 定制档位的服务商，减少 AI 降智、验证码风控与流媒体版权受限问题。',
    filter: (p) => p.lineBadges.includes('原生IP') || p.plans.some((pl) => pl.isCustom),
    sort: byScoreDesc,
  },
  {
    slug: 'best-coupons',
    navLabel: '独家优惠码折扣榜',
    group: 'scene',
    badge: '6折起',
    seoTitle: '2027 机场优惠码折扣排行：6折–8折真实可用汇总',
    metaDescription:
      '仅收录已核验有效专属优惠码的机场品牌，含浪网 6 折 lw888、神行 8 折 sx0077、大佬云 dly88、云界线 yjx888 等。',
    h1: '独家优惠码折扣榜（已核验有效）',
    intro:
      '所有优惠码均经 2026-12-07 人工核验，点击即可一键复制，下单前请注意核对适用周期（月付 / 全场 / 新人首单）。',
    filter: (p) => Boolean(p.coupon),
    sort: byScoreDesc,
  },
  {
    slug: 'bgp-multi-line',
    navLabel: 'BGP 三网优化多线榜',
    group: 'scene',
    seoTitle: '2027 BGP 三网优化机场推荐：移动/联通/电信全网兼容',
    metaDescription:
      '精选采用 BGP Anycast 与三网智能调度架构的专线机场，解决跨运营商晚高峰绕路问题。',
    h1: 'BGP 三网优化多线机场榜',
    intro:
      '通过国内多线 BGP 入口自动匹配电信、联通、移动最优路由，适合多宽带环境或跨城移动办公人群。',
    filter: (p) => p.lineBadges.includes('BGP'),
    sort: byScoreDesc,
  },
  {
    slug: 'enterprise-custom-ip',
    navLabel: '企业独享/原生家宽定制榜',
    group: 'scene',
    seoTitle: '2027 独享公网 IP 与企业定制专线机场推荐',
    metaDescription:
      '汇总支持独立带宽、独享公网 IP 与静态原生家宽 IP 定制的高端专线服务商，适合跨境电商与研发团队。',
    h1: '企业独享 / 静态原生家宽定制榜',
    intro:
      '针对跨境电商多账号防关联、团队固定出口 IP 白名单等商业场景，提供 ¥680/月级独立带宽与专属 IP 定制方案。',
    filter: (p) => p.plans.some((pl) => pl.isCustom),
    sort: byScoreDesc,
  },
  {
    slug: 'unlimited-devices',
    navLabel: '不限设备多端共享榜',
    group: 'scene',
    seoTitle: '2027 不限同时在线设备机场推荐：全家多端共享优选',
    metaDescription:
      '全库 15 家均支持不限在线设备数，按综合实力与性价比排序，适合手机、电脑、平板与软路由同时在线。',
    h1: '不限设备数多端共享机场榜',
    intro:
      '全系支持不限同时在线客户端数量，免去多设备挤下线烦恼，非常适合个人多终端或小团队共享。',
    filter: (p) => p.deviceLimit.includes('不限'),
    sort: byScoreDesc,
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProvidersForCategory(category: CategoryMeta): Provider[] {
  return [...PROVIDERS].filter(category.filter).sort(category.sort);
}
