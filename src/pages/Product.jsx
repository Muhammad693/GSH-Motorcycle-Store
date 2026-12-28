import { useState } from 'react'
import { bikes, bikeById, categoryById, products } from '../data/catalogue'
import { Link } from '../lib/router'
import { useStore } from '../lib/store'
import { Lines, Rise, Wipe } from '../components/Motion'
import { AddButton, Badges, Price, Rating, WishButton } from '../components/ProductCard'
import { Crumbs } from '../components/PageHead'
import { Quantity } from '../components/Panels'
import Icon from '../components/Icon'
import Img from '../components/Img'
import Rail from '../components/Rail'
import SampleNote from '../components/SampleNote'

export default function Product({ product: p }) {
  const [qty, setQty] = useState(1)
  const [zoom, setZoom] = useState(null)
  const { bike } = useStore()
  const category = categoryById(p.category)
  const mine = bike && bikeById(bike)
  const related = [...products.filter((x) => x.category === p.category), ...products.filter((x) => x.category !== p.category && x.fits.some((f) => p.fits.includes(f)))].filter((x) => x.id !== p.id).slice(0, 8)
  return (
    <div className="bg-white text-coal">
      <div className="wrap pb-16 pt-7">
        <Crumbs dark={false} trail={[['Home', ''], ['Categories', 'categories'], [category.name, `categories/${category.id}`], [p.name]]} />
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <Wipe onLoad className="relative overflow-hidden bg-mist lg:self-start">
            <div className="overflow-hidden [@media(hover:hover)]:cursor-zoom-in"
              onPointerMove={(e) => { if (e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); setZoom(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`) }}
              onPointerLeave={() => setZoom(null)}>
              <Img name={p.image} eager alt={p.name} sizes="(min-width:1024px) 700px, 100vw" className="aspect-square w-full object-cover transition-transform duration-300" style={{ transform: zoom ? 'scale(1.7)' : undefined, transformOrigin: zoom || '50% 50%' }} />
            </div>
            <div className="pointer-events-none absolute left-0 top-5 flex flex-col items-start gap-1"><Badges product={p} /></div>
          </Wipe>
          <div className="lg:py-4">
            <Lines as="h1" onLoad delay={0.15} className="text-[clamp(1.9rem,4vw,3.1rem)]" lines={[p.name]} />
            <Rise onLoad delay={0.35}>
              <Rating rating={p.rating} />
              <Price product={p} className="mt-4 text-2xl" />
              <p className="mt-5 max-w-[54ch] text-lg">{p.copy}</p>
            </Rise>
            <Rise onLoad delay={0.5}>
              <h2 className="mb-2 mt-7 font-bold">Fits</h2>
              <ul className="border-t border-rule">
                {bikes.map((b) => {
                  const ok = p.fits.includes(b.id)
                  return <li key={b.id} className={`flex items-center gap-3 border-b border-rule py-3 ${ok ? '' : 'text-stone'}`}><Icon name={ok ? 'check' : 'close'} size={19} strokeWidth="2.400" className={ok ? 'text-race' : ''} /><span><b>{b.make} {b.name}</b>{!ok && ' (not listed)'}</span>{ok && <Link to={`bikes/${b.id}`} className="ml-auto text-[0.94rem] underline decoration-race decoration-2 underline-offset-4">More for this bike</Link>}</li>
                })}
              </ul>
              {mine && !p.fits.includes(mine.id) && <p className="mt-4 border-l-4 border-race bg-mist p-4">You ride a {mine.name}, and this part is not listed for it.</p>}
              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-x-5"><Quantity value={qty} onChange={setQty} label="Quantity" /><AddButton product={p} qty={qty} className="min-w-[8.5rem] flex-1" /><WishButton product={p} /></div>
              <h2 className="mb-1 mt-9 font-bold">Specifications</h2>
              <p className="text-stone">Dimensions, materials and what is in the box will be listed here once confirmed.</p>
              <SampleNote className="mt-4" />
            </Rise>
          </div>
        </div>
      </div>
      <section className="wrap pb-20 pt-8 sm:pb-28"><Rail title="Goes with this" products={related} /></section>
    </div>
  )
}
