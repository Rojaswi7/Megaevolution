// Blog listing. Posts come from the company's public blog (data/blog.ts), used as placeholder articles.
import '@/styles/content.css'
import '@/styles/pg-app.css'
import { BLOG, BLOG_TOPICS } from '@/data/blog'
import { pageMeta, itemListLd } from '@/lib/seo'
import { TLink, Breadcrumbs, JsonLd } from '@/components/ui'
import { Canvas, CvHead, ArrowCta } from '@/components/canvas'
import { NewsletterForm } from '@/components/forms'
import { BlogList } from '@/components/content/Interactive'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/blog', title: 'Blog — Influencer Marketing by Market: Asia, the US and Latin America', description: 'Market notes for brands working with creators: shopping seasons, platform shifts, disclosure rules and what creators charge in Korea, Japan, Southeast Asia and beyond.' })
}

export default async function BlogPage({ params }: P) {
  const { lang } = await params
  const posts = BLOG.map(({ body, ...p }) => p) // the listing doesn't need article bodies
  return (
    <>
      <JsonLd data={itemListLd(BLOG.map((p) => ({ name: p.title, url: `/blog/${p.slug}` })))} />
      <Canvas tone="navy" className="cv--hero pa-hero">
        <Breadcrumbs lang={lang} items={[{ name: 'Blog', path: '/blog' }]} />
        <CvHead as="h1" eyebrow="Blog" title="What’s moving,|market by market.">Shopping seasons, platform shifts and rules that change how creator campaigns run.</CvHead>
      </Canvas>

      <Canvas label="Posts">
        <BlogList lang={lang} posts={posts} topics={BLOG_TOPICS} />
        <div className="cv-cta">
          <ArrowCta lang={lang} to="/creators" cta="blog_search_creators" dark>Search creators</ArrowCta>
          <TLink lang={lang} to="/markets" cta="blog_to_markets">See every market</TLink>
        </div>
      </Canvas>

      <Canvas tone="navy" label="Newsletter" className="pa-news">
        <CvHead eyebrow="Newsletter" title="The market report,|once a month.">What’s selling, which platforms are moving and what creators charge, by market.</CvHead>
        <div className="cv-panel cv-panel--white pa-news__form"><NewsletterForm source="blog" /></div>
      </Canvas>
    </>
  )
}
