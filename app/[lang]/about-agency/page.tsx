// Agency landing page, also the Google Ads landing page. Shows the reviewed Pattern A v2 design
// exactly as approved (public/agency-a), under the site header and above the site footer.
import { href } from '@/data/site'
import { MARKETS, REGIONS } from '@/data/markets'
import { pageMeta, serviceLd, offerLd } from '@/lib/seo'
import { JsonLd } from '@/components/ui'
import AgencyEmbed from '@/components/agency/AgencyEmbed'

type P = { params: Promise<{ lang: string }> }
const PATH = '/about-agency'
const DESC = 'A full-service influencer marketing agency for Korea, Japan, Southeast Asia and the Americas. One dedicated account manager, a local manager in every market. No brief needed to start.'

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: PATH, title: 'Influencer Marketing Agency — Local Managers in Every Market', description: DESC })
}

export default async function AboutAgency({ params }: P) {
  const { lang } = await params
  return (
    <>
      <JsonLd data={serviceLd({
        name: 'MegaEvolution influencer marketing agency', description: DESC, path: href(lang, PATH),
        areaServed: [...MARKETS.map((m) => m.name), ...REGIONS.map((r) => r.name)],
        offers: [offerLd(null, 'USD', href(lang, `${PATH}#inquiry`))],
      })} />
      <h1 className="sr">Influencer marketing agency with a local manager in every market</h1>
      <AgencyEmbed />
    </>
  )
}
