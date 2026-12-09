import { useLayoutEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import './glass.css'

const isPhone = matchMedia('(max-width: 768px), (max-height: 500px)').matches
const t0 = performance.now()

// Glass settings shared by the header and the About Me pane: a clear lens with a light
// frost and a faint dark tint, close to the current liquidGL look over the video
const optics = { tintColor: '#121212', bendMode: 'bezel' as const, refraction: 2, bendDepth: 0.4, zoom: 1.5, dispersion: 0.3, saturation: 1.2, rimShine: 0.5 }

// Turns one of the page's static glass panes into a Liquid Glass UI card, keeping its markup
function Pane({ className, nodes }: { className: string; nodes: Node[] }) {
  const host = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    nodes.forEach((n) => host.current!.appendChild(n))
  }, [nodes])
  return <GlassCard ref={host} live className={`${className} rounded-[30px]`} tint={0.06} blur={1.5} optics={optics} />
}

for (const el of Array.from(document.querySelectorAll<HTMLElement>('.glass-effect'))) {
  const className = Array.from(el.classList).filter((c) => c !== 'glass-effect' && c !== 'glass-fallback').join(' ')
  const nodes = Array.from(el.childNodes)
  const mount = document.createElement('div')
  mount.style.display = 'contents'
  el.replaceWith(mount)
  flushSync(() => createRoot(mount).render(<Pane className={className} nodes={nodes} />))
}
window.dispatchEvent(new Event('resize'))

// Small meter for testing: when the glass first drew, and frames per second while scrolling
const meter = document.createElement('div')
meter.className = 'glass-meter'
meter.title = 'Tap to hide'
meter.onclick = () => meter.remove()
document.body.appendChild(meter)
let ready = ''
const header = document.querySelector('.glass-pane')
const watch = new MutationObserver(() => {
  if (header?.hasAttribute('data-glass-ready') && !ready) {
    ready = `${Math.round(performance.now() - t0)} ms`
    watch.disconnect()
  }
})
if (header) watch.observe(header, { attributes: true, attributeFilter: ['data-glass-ready'] })
let frames = 0
let last = performance.now()
let fps = 0
let worst = 0
let prev = last
function tick(now: number) {
  frames++
  worst = Math.max(worst, now - prev)
  prev = now
  if (now - last >= 1000) {
    fps = Math.round((frames * 1000) / (now - last))
    meter.textContent = `Liquid Glass UI · ${isPhone ? 'phone' : 'desktop'} · glass ready: ${ready || '…'} · ${fps} fps · slowest frame ${Math.round(worst)} ms`
    frames = 0
    worst = 0
    last = now
  }
  requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
