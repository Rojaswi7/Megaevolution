// Studio checkout (mock) on the canvas shell. noindex and blocked in robots.txt.
import '@/styles/studio.css'
import '@/styles/pg-product.css'
import { pageMeta } from '@/lib/seo'
import { Breadcrumbs } from '@/components/ui'
import { Canvas, CvHead } from '@/components/canvas'
import Checkout from '@/components/studio/Checkout'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/video-editing/checkout', title: 'Order a Video — Checkout', description: 'Order edited videos from the Video Editing Studio: choose short or long videos, pay by card and send your brief.', noindex: true })
}

export default async function CheckoutPage({ params }: P) {
  const { lang } = await params
  return (
    <>
      <Canvas tone="navy" className="cv--hero on-dark pg-hero pg-hero--short" label="Checkout">
        <Breadcrumbs lang={lang} items={[{ name: 'Video Editing Studio', path: '/video-editing' }, { name: 'Checkout', path: '/video-editing/checkout' }]} />
        <CvHead as="h1" eyebrow="Video Editing Studio" title="Order a video.|Brief us after you pay.">Choose short or long videos and how many, pay by card, then upload your footage on the order page.</CvHead>
      </Canvas>
      <Canvas label="Checkout" className="st-co">
        <Checkout lang={lang} />
      </Canvas>
    </>
  )
}
