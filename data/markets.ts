// Markets on the map and on /markets/[slug].
// Platform order and shopping apps are general market knowledge — each local
// team should confirm before launch. Manager names are SAMPLE placeholders.
// Taiwan is intentionally not listed. Facebook is intentionally never shown.
import { MARKET_STRENGTHS } from './marketStrengths'

export type Market = {
  id: string; slug: string; name: string; short: string; adjective: string; city: string
  langs: string[]; currency: string; lat: number; lon: number
  watches: string[] // ranked; logos are drawn only for Instagram / TikTok / YouTube
  shops: string[]
  strong: string[] // category slugs
  manager: { name: string; role: string } // SAMPLE
  fact: string // one market fact used in programmatic intros
  season: string
  near: string[]
}

export const MARKETS: Market[] = [
  {
    id: 'kr', slug: 'korea', name: 'South Korea', short: 'Korea', adjective: 'Korean', city: 'Seoul',
    langs: ['Korean'], currency: 'KRW', lat: 37.6, lon: 127.0,
    watches: ['YouTube', 'Instagram', 'TikTok', 'Naver'], shops: ['Coupang', 'Naver Shopping', 'Olive Young', 'Kurly'],
    strong: ['beauty', 'fashion', 'gaming'],
    manager: { name: 'Seo-yeon (sample)', role: 'Korea campaign manager' },
    fact: 'Koreans check YouTube reviews and Naver before buying, so long-form creators matter.',
    season: 'Chuseok, Black Friday week and the December gifting season', near: ['japan', 'china', 'vietnam'],
  },
  {
    id: 'jp', slug: 'japan', name: 'Japan', short: 'Japan', adjective: 'Japanese', city: 'Tokyo',
    langs: ['Japanese'], currency: 'JPY', lat: 35.7, lon: 139.7,
    watches: ['YouTube', 'Instagram', 'TikTok', 'LINE', 'X'], shops: ['Amazon', 'Rakuten', 'Yahoo! Shopping', 'Qoo10'],
    strong: ['gaming', 'beauty', 'food'],
    manager: { name: 'Haruka (sample)', role: 'Japan campaign manager' },
    fact: 'Japan rewards consistent niche creators, and paid-post disclosure rules are strict.',
    season: 'New Year fukubukuro sales, Golden Week and the summer bonus season', near: ['korea', 'china', 'united-states'],
  },
  {
    id: 'cn', slug: 'china', name: 'China', short: 'China', adjective: 'Chinese', city: 'Shanghai',
    langs: ['Mandarin'], currency: 'CNY', lat: 31.2, lon: 121.5,
    watches: ['Douyin', 'Xiaohongshu', 'Bilibili'], shops: ['Taobao', 'JD.com', 'Pinduoduo', 'Douyin Shop'],
    strong: ['beauty', 'fashion', 'tech'],
    manager: { name: 'Lin (sample)', role: 'China campaign manager' },
    fact: 'In China, discovery and checkout share one app, so creator posts are the storefront.',
    season: '618, Singles’ Day (11.11) and Lunar New Year', near: ['korea', 'japan', 'vietnam'],
  },
  {
    id: 'vn', slug: 'vietnam', name: 'Vietnam', short: 'Vietnam', adjective: 'Vietnamese', city: 'Ho Chi Minh City',
    langs: ['Vietnamese'], currency: 'VND', lat: 10.8, lon: 106.7,
    watches: ['TikTok', 'YouTube', 'Instagram'], shops: ['Shopee', 'TikTok Shop', 'Lazada'],
    strong: ['beauty', 'food', 'lifestyle'],
    manager: { name: 'Ngọc (sample)', role: 'Vietnam campaign manager' },
    fact: 'TikTok Shop leads in Vietnam, and buyers trust creator reviews and livestreams.',
    season: 'Tết, the 9.9 to 12.12 double-day sales and back-to-school', near: ['thailand', 'philippines', 'indonesia'],
  },
  {
    id: 'th', slug: 'thailand', name: 'Thailand', short: 'Thailand', adjective: 'Thai', city: 'Bangkok',
    langs: ['Thai'], currency: 'THB', lat: 13.75, lon: 100.5,
    watches: ['YouTube', 'TikTok', 'Instagram', 'LINE'], shops: ['Shopee', 'Lazada', 'TikTok Shop'],
    strong: ['beauty', 'food', 'lifestyle'],
    manager: { name: 'Ploy (sample)', role: 'Thailand campaign manager' },
    fact: 'Thai buyers often close the sale in LINE chat, so posts need a clear link.',
    season: 'Songkran, mid-year sales and the 11.11 / 12.12 double days', near: ['vietnam', 'indonesia', 'philippines'],
  },
  {
    id: 'id', slug: 'indonesia', name: 'Indonesia', short: 'Indonesia', adjective: 'Indonesian', city: 'Jakarta',
    langs: ['Bahasa Indonesia'], currency: 'IDR', lat: -6.2, lon: 106.8,
    watches: ['YouTube', 'TikTok', 'Instagram'], shops: ['Shopee', 'Tokopedia', 'TikTok Shop', 'Lazada'],
    strong: ['food', 'beauty', 'gaming'],
    manager: { name: 'Dewi (sample)', role: 'Indonesia campaign manager' },
    fact: 'Indonesia is many regional markets, so campaigns mix national and city-level creators.',
    season: 'Ramadan and Lebaran, Harbolnas (12.12) and payday sales', near: ['vietnam', 'thailand', 'philippines'],
  },
  {
    id: 'ph', slug: 'philippines', name: 'Philippines', short: 'Philippines', adjective: 'Filipino', city: 'Manila',
    langs: ['Filipino', 'English'], currency: 'PHP', lat: 14.6, lon: 121.0,
    watches: ['YouTube', 'TikTok', 'Instagram'], shops: ['Shopee', 'Lazada', 'TikTok Shop'],
    strong: ['beauty', 'food', 'lifestyle'],
    manager: { name: 'Bea (sample)', role: 'Philippines campaign manager' },
    fact: 'TikTok LIVE selling is strong in the Philippines, and English briefs work as-is.',
    season: 'The long “ber months” Christmas season, payday sales and double days', near: ['vietnam', 'indonesia', 'thailand'],
  },
  {
    id: 'us', slug: 'united-states', name: 'United States', short: 'US', adjective: 'American', city: 'Los Angeles',
    langs: ['English', 'Spanish'], currency: 'USD', lat: 34.05, lon: -118.24,
    watches: ['YouTube', 'Instagram', 'TikTok'], shops: ['Amazon', 'TikTok Shop', 'Walmart', 'Target'],
    strong: ['tech', 'beauty', 'gaming'],
    manager: { name: 'Jordan (sample)', role: 'US campaign manager' },
    fact: 'US creators price usage rights and exclusivity separately, so state them up front.',
    season: 'Back-to-school, Black Friday to Cyber Monday and the holidays', near: ['mexico', 'brazil', 'europe'],
  },
  {
    id: 'mx', slug: 'mexico', name: 'Mexico', short: 'Mexico', adjective: 'Mexican', city: 'Mexico City',
    langs: ['Spanish'], currency: 'MXN', lat: 19.43, lon: -99.13,
    watches: ['YouTube', 'TikTok', 'Instagram'], shops: ['Mercado Libre', 'Amazon', 'TikTok Shop', 'Shein'],
    strong: ['beauty', 'food', 'lifestyle'],
    manager: { name: 'Camila (sample)', role: 'Mexico campaign manager' },
    fact: 'Mexico is the largest Spanish-speaking creator market, with reach beyond its borders.',
    season: 'Hot Sale, El Buen Fin and the December holidays', near: ['united-states', 'brazil', 'europe'],
  },
  {
    id: 'br', slug: 'brazil', name: 'Brazil', short: 'Brazil', adjective: 'Brazilian', city: 'São Paulo',
    langs: ['Portuguese'], currency: 'BRL', lat: -23.55, lon: -46.63,
    watches: ['YouTube', 'Instagram', 'TikTok'], shops: ['Mercado Livre', 'Shopee', 'Amazon', 'Magalu'],
    strong: ['beauty', 'fashion', 'gaming'],
    manager: { name: 'Larissa (sample)', role: 'Brazil campaign manager' },
    fact: 'Brazil is one of the busiest Instagram markets, and campaigns run in Portuguese.',
    season: 'Carnival, Dia das Mães and Black Friday', near: ['mexico', 'united-states', 'europe'],
  },
  {
    id: 'eu', slug: 'europe', name: 'Europe', short: 'Europe', adjective: 'European', city: 'Berlin',
    langs: ['English', 'German', 'French', 'Spanish'], currency: 'EUR', lat: 50.1, lon: 8.7,
    watches: ['YouTube', 'Instagram', 'TikTok'], shops: ['Amazon', 'Zalando', 'TikTok Shop', 'Vinted'],
    strong: ['beauty', 'fashion', 'tech'],
    manager: { name: 'Elena (sample)', role: 'Europe campaign manager' },
    fact: 'Europe shares ad-disclosure rules but not languages, so we cast country by country.',
    season: 'Summer sales, Black Week and the Christmas markets season', near: ['united-states', 'brazil', 'mexico'],
  },
]

// General region labels on the map. Not pages of their own — they route to the agency form.
export const REGIONS = [
  { id: 'me', name: 'Middle East', lat: 25.2, lon: 55.3 },
  { id: 'latam', name: 'Latin America', lat: 1, lon: -72 },
]

export const marketBySlug = Object.fromEntries(MARKETS.map((m) => [m.slug, m]))
export const marketById = Object.fromEntries(MARKETS.map((m) => [m.id, m]))

// Short versions of the megaevolution.io market copy. The generated file stays untouched so a
// refresh can't bring the long text back onto the page.
type ShortCopy = { summary: string; hard: string[]; different: string[] }
const SHORT: Record<string, ShortCopy> = {
  kr: { summary: 'High standards and fierce creator competition.', hard: ['Audiences expect very polished content.', 'Top creators sit behind MCNs.', 'Undisclosed or pushy ads backfire.'], different: ['Clear visual guides and strict quality checks.', 'We find the best performers and negotiate terms.', 'Creator-native formats that feel like normal posts.'] },
  jp: { summary: 'Trust and subtle storytelling sell.', hard: ['Buyers value honesty and social trust.', 'Platform habits differ from the rest of Asia.', 'Hard selling performs poorly.'], different: ['Creators with long-standing audience trust.', 'Channel plans built on Japanese habits.', 'Campaigns shaped to each creator’s style.'] },
  cn: { summary: 'Closed platforms that need a native approach.', hard: ['Each platform has its own rules and formats.', 'Top creators are hard to reach from outside.', 'Pricing and regulation need local know-how.'], different: ['Content built for Xiaohongshu, Douyin and Weibo.', 'Local networks to reach top creators.', 'Our local team handles compliance and negotiation.'] },
  vn: { summary: 'Peer reviews drive buying across many platforms.', hard: ['Each platform needs its own strategy.', 'Pushy or poorly matched posts fall flat.', 'Trends move fast.'], different: ['Creative tuned to each platform.', 'Creators with real audience trust.', 'Quick local execution when trends shift.'] },
  th: { summary: 'Entertainment first, then the product.', hard: ['Viewers skip anything that feels like an ad.', 'Buyers research and compare before buying.', 'Creators distrust cold outreach from abroad.'], different: ['Ideas that entertain and fit the product in.', 'Creators who show real, honest use.', 'Local relationships for outreach.'] },
  ph: { summary: 'Relatable, entertaining creators win.', hard: ['English and Tagalog content land differently.', 'Product-first posts get skipped.', 'A crowded creator scene.'], different: ['English, Tagalog or a mix, per audience.', 'Products woven into entertaining stories.', 'Creators with trust and a good brand fit.'] },
  id: { summary: 'Many regions, many languages, one campaign.', hard: ['A crowded creator scene.', 'Ad rules vary by category.', 'Translation alone isn’t enough.'], different: ['Local compliance support by category.', 'Content adapted to regional languages.', 'Data to find creators who stand out.'] },
  us: { summary: 'Crowded, fast-moving and strictly regulated.', hard: ['Creators get flooded with offers.', 'Trends fade quickly.', 'FTC disclosure rules are enforced.'], different: ['Creators picked on audience data, not size.', 'Fast production that keeps up with trends.', 'Disclosure built into briefs and contracts.'] },
}

/** Copy from the megaevolution.io market pages, shortened where we have a short version. */
export function strengths(id: string) {
  const key = id === 'mx' || id === 'br' ? 'latam' : id
  const full = (MARKET_STRENGTHS as any)[key] || null
  return full && SHORT[key] ? { ...full, ...SHORT[key] } : full
}

export const LOGO_PLATFORMS = ['Instagram', 'TikTok', 'YouTube']
