// FAQ blocks. Each one renders with FAQPage JSON-LD.
import { ANALYTICS_LIMITS } from './pricing'

export const HOME_FAQ = [
  { q: 'How do I find creators in a specific country?', a: 'Pick a country, category and platform. Each result shows followers, views, engagement and a starting rate.' },
  { q: 'How much does it cost to work with a creator?', a: 'Each creator sets their own rates. You see a “from” price in your currency, and the full rate card on the profile.' },
  { q: 'What if I don’t have time to run the campaign myself?', a: 'Use the agency. One account manager, plus a local manager in each market. No brief needed.' },
  { q: 'Which platforms and markets do you cover?', a: 'Instagram, TikTok and YouTube in Korea, Japan, China, Vietnam, Thailand, Indonesia, the Philippines, the US, Mexico, Brazil and Europe. Ask about the Middle East and the rest of Latin America.' },
  { q: 'Can you edit videos for us without a creator campaign?', a: 'Yes. The Video Editing Studio turns raw footage into ready-to-post videos, revisions included.' },
  { q: 'Is the creator data reliable?', a: 'It comes from official access: YouTube API approved, Meta API verified, TikTok app approved.' },
]

export const AGENCY_FAQ = [
  { q: 'Do I need a brief to get started?', a: 'No. Tell us the product and market. We send two or three options with rough costs.' },
  { q: 'Who will I be talking to?', a: 'One account manager, in your language. A local manager in each market works with the creators.' },
  { q: 'Can you run several countries at once?', a: 'Yes. For JINRO, 670 creators posted in 14 countries in one window, with one report.' },
  { q: 'How is the agency service priced?', a: 'You approve a budget before anything is booked. Creator fees and our fee are shown separately.' },
  { q: 'How long does a campaign take?', a: 'It depends on creators and markets. You get a timeline with the options.' },
]

export const STUDIO_FAQ = [
  { q: 'What do I need to send?', a: 'Your raw footage and a short brief. You upload both right after paying.' },
  { q: 'How many revisions are included?', a: 'A set number of free revisions (being confirmed). Extra ones can be added on the order page.' },
  { q: 'Do you edit long videos too?', a: 'Yes. Short for TikTok, Reels and Shorts, or long for YouTube.' },
  { q: 'What do Plus and Max change?', a: 'Monthly plans for teams that order often. Every video costs less; cancel any time.' },
  { q: 'Can I get a refund?', a: 'Refund terms show next to the pay button. Final terms are being confirmed.' },
]

export const PRICING_FAQ = [
  { q: 'Can I use the tools without a plan?', a: 'Yes. Each tool has a pay-per-use price.' },
  { q: 'What does yearly billing save?', a: 'Yearly costs less than monthly. The saving is in the plan table.' },
  { q: 'How many audience breakdowns can I open?', a: `${ANALYTICS_LIMITS.loggedOut} a day without an account, ${ANALYTICS_LIMITS.verifiedBrand} for verified brands, more on paid plans.` },
  { q: 'Is creator search free?', a: 'Yes. A free account lets you save lists.' },
  { q: 'Do you offer enterprise plans?', a: 'Yes, for agencies and multi-brand groups, with roles and per-brand invoices.' },
]

export const CREATOR_FAQ = [
  { q: 'Does it cost anything to join?', a: 'No. Creating a profile is free.' },
  { q: 'Which currency are my rates in?', a: 'Yours. Brands see it converted to theirs.' },
  { q: 'Can AI set my prices?', a: 'AI pre-fills your rates from your numbers. Edit any rate, or switch it off.' },
  { q: 'I’m signed to an MCN. Can I still join?', a: 'Yes. “Join as my MCN” is ticked if they invited you, or apply later.' },
]

export const MCN_FAQ = [
  { q: 'What do MCNs get?', a: 'A public roster page, a talent dashboard, contracts with counter-offers and a shared inbox.' },
  { q: 'Can we use our own domain?', a: 'Your page starts at megaevolution.io/mcn/your-name. Custom domains are planned.' },
  { q: 'How do creators join our MCN?', a: 'Send your invite link. “Join as my MCN” is ticked by default; you approve them.' },
]
