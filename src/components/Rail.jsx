import { useCallback, useEffect, useRef, useState } from 'react'
import ProductCard from './ProductCard'
import Icon from './Icon'
import { Lines } from './Motion'

// Swipeable product carousel with buttons and arrow keys.
export default function Rail({ title, products, action }) {
  const ref = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const measure = useCallback(() => {
    const el = ref.current
    if (el) setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }, [])
  useEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [measure, products])
  const go = (d) => {
    const el = ref.current
    const step = el.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap)
    el.scrollBy({ left: d * step * Math.max(1, Math.floor(el.clientWidth / step) - 1), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <Lines className="d-section" lines={[title]} />
        <div className="flex items-center gap-4">
          {action}
          <div className="hidden gap-2 sm:flex">
            {[[-1, 'left', 'Previous products', edge.start], [1, 'right', 'Next products', edge.end]].map(([d, icon, label, off]) => (
              <button key={icon} type="button" aria-label={label} disabled={off} onClick={() => go(d)} className="grid h-11 w-11 place-items-center border border-coal transition hover:bg-coal hover:text-white disabled:pointer-events-none disabled:border-rule disabled:text-stone/50">
                <Icon name={icon} size={20} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div ref={ref} className="rail max-sm:-mx-4 max-sm:scroll-px-4 max-sm:px-4" tabIndex={0} role="group" aria-label={title} onScroll={measure}
        onKeyDown={(e) => { if (e.target !== e.currentTarget) return; if (e.key === 'ArrowRight') { e.preventDefault(); go(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) } }}>
        {products.map((p, i) => (
          <div key={p.id} className="w-[64vw] max-w-[17.5rem] sm:w-[17.5rem]"><ProductCard product={p} index={i} sizes="280px" /></div>
        ))}
      </div>
    </div>
  )
}
