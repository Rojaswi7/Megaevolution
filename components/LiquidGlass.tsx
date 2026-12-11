'use client'
// Real refraction for liquid glass surfaces. CSS alone can only blur what is behind a panel; real glass
// bends it. For every element marked `data-lg`, this builds a displacement map shaped like the element
// (a rounded slab with a curved rim) and uses it as an SVG filter on the backdrop, so photos and lines
// behind the glass bend at the edges. Chromium only; other browsers keep the CSS glass from glass.css.
//   data-lg            turn it on           data-lg-rim="28"   rim width in px (how far the bend reaches)
//   data-lg-bend="60"  bend strength        data-lg-blur="1.5" blur inside the glass, in px
import { useEffect, useRef } from 'react'

const SVG_NS = 'http://www.w3.org/2000/svg'

function displacementMap(w: number, h: number, radius: number, rim: number): string {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const ctx = c.getContext('2d')
  if (!ctx) return ''
  const img = ctx.createImageData(w, h)
  const d = img.data
  const r = Math.min(radius, w / 2, h / 2)
  const hw = w / 2, hh = h / 2
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hw, py = y + 0.5 - hh
      const qx = Math.abs(px) - (hw - r), qy = Math.abs(py) - (hh - r)
      // distance to the rounded-rectangle edge (negative inside) and the outward normal
      let dist: number, nx = 0, ny = 0
      if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy) || 1; dist = l - r; nx = (qx / l) * Math.sign(px); ny = (qy / l) * Math.sign(py) }
      else if (qx > qy) { dist = qx - r; nx = Math.sign(px) } else { dist = qy - r; ny = Math.sign(py) }
      const depth = -dist
      let dx = 0, dy = 0
      if (depth >= 0 && depth < rim) {
        const t = 1 - depth / rim
        const m = t * t * t // the rim is a curve: almost flat inside, steep at the edge
        dx = -nx * m; dy = -ny * m
      }
      const i = (y * w + x) * 4
      d[i] = 128 + dx * 127; d[i + 1] = 128 + dy * 127; d[i + 2] = 128; d[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return c.toDataURL()
}

export default function LiquidGlass() {
  const svg = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const host = svg.current
    // url() filters on the backdrop only work in Chromium
    const chromium = /Chrome\/|Chromium\/|Edg\//.test(navigator.userAgent) && !/Firefox\//.test(navigator.userAgent)
    if (!host || !chromium || window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return

    let seq = 0
    const filters = new Map<Element, SVGFilterElement>()
    const timers = new Map<Element, number>()

    const build = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect()
      const w = Math.round(rect.width), h = Math.round(rect.height)
      if (w < 8 || h < 8) return
      const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
      const rim = Number(el.dataset.lgRim || 26)
      const bend = Number(el.dataset.lgBend || 56)
      const blur = Number(el.dataset.lgBlur || 1.5)
      let f = filters.get(el)
      if (!f) {
        f = document.createElementNS(SVG_NS, 'filter')
        f.id = `lg-${++seq}`
        f.setAttribute('color-interpolation-filters', 'sRGB')
        f.setAttribute('filterUnits', 'userSpaceOnUse')
        f.setAttribute('primitiveUnits', 'userSpaceOnUse')
        f.innerHTML = '<feImage result="map" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G" result="bent"/><feGaussianBlur in="bent" result="soft"/><feColorMatrix in="soft" type="saturate" values="1.5"/>'
        host.appendChild(f)
        filters.set(el, f)
      }
      const image = f.firstElementChild as SVGElement
      // Chromium measures a backdrop filter in device pixels, not CSS pixels, so everything is scaled by the pixel ratio
      const dpr = window.devicePixelRatio || 1
      for (const [k, v] of [['x', 0], ['y', 0], ['width', w * dpr], ['height', h * dpr]] as const) { f.setAttribute(k, String(v)); image.setAttribute(k, String(v)) }
      image.setAttribute('href', displacementMap(w, h, radius, Math.min(rim, w / 2, h / 2)))
      // the blur and saturation live inside the SVG filter: chaining CSS filters after url() misplaces the backdrop in Chromium
      f.children[1].setAttribute('scale', String(bend * dpr))
      f.children[2].setAttribute('stdDeviation', String(blur * dpr))
      const value = `url(#${f.id})`
      el.style.setProperty('backdrop-filter', value)
      el.style.setProperty('-webkit-backdrop-filter', value)
      el.classList.add('is-lg')
    }

    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement
        window.clearTimeout(timers.get(el))
        timers.set(el, window.setTimeout(() => build(el), 80))
      }
    })
    const watch = () => document.querySelectorAll<HTMLElement>('[data-lg]').forEach((el) => { if (!timers.has(el)) { timers.set(el, 0); ro.observe(el) } })
    watch()
    // zooming the page changes the pixel ratio without resizing the elements
    let lastDpr = window.devicePixelRatio
    const onResize = () => { if (window.devicePixelRatio !== lastDpr) { lastDpr = window.devicePixelRatio; filters.forEach((_, el) => build(el as HTMLElement)) } }
    window.addEventListener('resize', onResize)
    const mo = new MutationObserver(watch)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { ro.disconnect(); mo.disconnect(); window.removeEventListener('resize', onResize); timers.forEach((t) => window.clearTimeout(t)) }
  }, [])

  return <svg ref={svg} aria-hidden="true" focusable="false" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} />
}
