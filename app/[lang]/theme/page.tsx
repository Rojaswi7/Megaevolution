// /theme moved to /design-system, which shows every token and component.
import { redirect } from 'next/navigation'
import { href } from '@/data/site'

type P = { params: Promise<{ lang: string }> }

export default async function ThemePage({ params }: P) {
  const { lang } = await params
  redirect(href(lang, '/design-system'))
}
