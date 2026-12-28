import { useDeferredValue, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore, money } from '../lib/store'
import { Link, useRouter } from '../lib/router'
import { bikeById, categories, categoryById, fitsLabel, productById, products } from '../data/catalogue'
import { ease } from './Motion'
import Icon from './Icon'
import Img from './Img'
import Overlay from './Overlay'
import { AddButton, Badges, Price, Rating, WishButton } from './ProductCard'
import SampleNote from './SampleNote'

export function Quantity({ value, onChange, min = 1, label }) {
  return (
    <div className="flex h-12 items-center border border-rule bg-white text-coal" role="group" aria-label={label}>
      <button type="button" className="iconbtn" aria-label="One less" disabled={value <= min} onClick={() => onChange(value - 1)}><Icon name="minus" size={18} /></button>
      <span className="w-7 text-center font-bold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className="iconbtn" aria-label="One more" disabled={value >= 99} onClick={() => onChange(value + 1)}><Icon name="plus" size={18} /></button>
    </div>
  )
}

function Cart() {
  const { panel, setPanel, lines, setQty, total, count } = useStore()
  const [checkout, setCheckout] = useState(false)
  const close = () => setPanel(null)
  useEffect(() => { if (panel !== 'cart') setCheckout(false) }, [panel])
  return (
    <Overlay open={panel === 'cart'} side="right" label="Cart" onClose={close} className="bg-white text-coal">
      <div className="flex min-h-full flex-col">
        <div className="sticky top-0 z-10 flex h-[4.5rem] items-center justify-between bg-white pl-5 pr-3">
          <h2 className="display text-2xl">Cart{count > 0 && ` (${count})`}</h2>
          <button type="button" className="iconbtn" aria-label="Close cart" onClick={close}><Icon name="close" /></button>
        </div>
        {lines.length ? (
          <>
            <ul className="flex-1 px-5">
              <AnimatePresence initial={false}>
                {lines.map(({ product: p, qty }) => (
                  <motion.li key={p.id} layout exit={{ opacity: 0, x: 60 }} transition={{ duration: 0.3, ease }} className="flex gap-4 border-t border-rule py-4">
                    <Link to={`products/${p.id}`} className="w-24 flex-none" tabIndex={-1} aria-hidden="true"><Img name={p.image} sizes="96px" className="aspect-square w-full object-cover" /></Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link to={`products/${p.id}`} className="font-semibold leading-snug">{p.name}</Link>
                        <button type="button" className="iconbtn -mr-2 -mt-2.5 text-stone" aria-label={`Remove ${p.name}`} onClick={() => setQty(p.id, 0)}><Icon name="trash" size={19} /></button>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2"><Quantity value={qty} onChange={(n) => setQty(p.id, n)} label={`Quantity of ${p.name}`} /><b>{money(p.price * qty)}</b></div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="sticky bottom-0 border-t border-rule bg-white px-5 pb-6 pt-4">
              <p className="mb-1 flex justify-between text-xl font-bold"><span>Subtotal</span><span>{money(total)}</span></p>
              <p className="mb-4 text-[0.94rem] text-stone">Delivery is worked out at checkout.</p>
              {checkout
                ? <motion.p role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border-l-4 border-race bg-mist p-4">Online payment is not connected yet, so no order was placed. Your cart is saved on this device.</motion.p>
                : <button type="button" className="btn w-full" onClick={() => setCheckout(true)}>Check out</button>}
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-start justify-center gap-5 px-8 pb-20">
            <p className="display text-3xl">Nothing packed yet.</p>
            <p className="text-stone">Start with what fits your bike.</p>
            <div className="flex flex-wrap gap-4"><Link to="bikes/gs-150" className="btn btn-dark">Shop GS 150</Link><Link to="bikes/ybr-125" className="btn btn-dark">Shop YBR 125</Link></div>
          </div>
        )}
      </div>
    </Overlay>
  )
}

function Search() {
  const { panel, setPanel } = useStore()
  const [q, setQ] = useState('')
  const term = useDeferredValue(q).trim().toLowerCase()
  const named = (p) => term.split(/\s+/).some((w) => p.name.toLowerCase().includes(w)) // name matches first
  const hits = term
    ? products.filter((p) => {
        const hay = [p.name, p.copy, categoryById(p.category).name, ...p.fits.map((f) => `${bikeById(f).make} ${bikeById(f).name} ${bikeById(f).name.replace(' ', '')}`)].join(' ').toLowerCase()
        return term.split(/\s+/).every((w) => hay.includes(w))
      }).sort((a, b) => named(b) - named(a))
    : []
  return (
    <Overlay open={panel === 'search'} side="top" label="Search" onClose={() => setPanel(null)} className="bg-white text-coal">
      <div className="wrap pb-10 pt-5">
        <div className="flex items-center gap-2 border-b-2 border-coal focus-within:border-race">
          <Icon name="search" />
          <input id="site-search" data-autofocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tail bags, lights, GS 150" aria-label="Search products" autoComplete="off" className="h-16 min-w-0 flex-1 bg-transparent px-2 text-xl font-semibold outline-none placeholder:font-medium placeholder:text-stone" />
          <button type="button" className="iconbtn" aria-label="Close search" onClick={() => setPanel(null)}><Icon name="close" /></button>
        </div>
        {!term && (
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {categories.map((c) => <li key={c.id}><Link to={`categories/${c.id}`} className="chip">{c.name}</Link></li>)}
          </ul>
        )}
        {term && <p role="status" className="mt-5 text-stone">{hits.length ? `${hits.length} ${hits.length === 1 ? 'result' : 'results'}` : `No match for “${q.trim()}”. Try a part name, or browse all categories.`}</p>}
        <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {hits.map((p, i) => (
            <motion.li key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 8) * 0.03 }}>
              <Link to={`products/${p.id}`} className="flex items-center gap-4 pr-3 transition-colors hover:bg-mist">
                <Img name={p.image} sizes="88px" className="h-[5.5rem] w-[5.5rem] flex-none object-cover" />
                <span className="min-w-0"><b className="block leading-snug">{p.name}</b><span className="block text-[0.9rem] text-stone">{fitsLabel(p)}</span><span className="font-semibold">{money(p.price)}</span></span>
              </Link>
            </motion.li>
          ))}
        </ul>
        {term && !hits.length && <Link to="categories" className="btn btn-dark mt-4">Browse categories</Link>}
      </div>
    </Overlay>
  )
}

function QuickView() {
  const { quickView, setQuickView } = useStore()
  const [last, setLast] = useState(null)
  useEffect(() => { if (quickView) setLast(quickView) }, [quickView])
  const p = productById(quickView || last)
  return (
    <Overlay open={!!quickView} side="center" label={p ? p.name : 'Quick view'} onClose={() => setQuickView(null)} className="bg-white text-coal">
      {p && (
        <div className="grid sm:grid-cols-2">
          <div className="relative bg-mist"><Img name={p.image} alt={p.name} sizes="(min-width:640px) 448px, 100vw" className="aspect-[4/3] w-full object-cover sm:aspect-square" /><div className="absolute left-0 top-4 flex flex-col items-start gap-1"><Badges product={p} /></div></div>
          <div className="flex flex-col p-5 sm:p-8">
            <button type="button" className="iconbtn !absolute right-2 top-2" aria-label="Close quick view" onClick={() => setQuickView(null)}><Icon name="close" /></button>
            <h2 className="display pr-9 text-[1.7rem]">{p.name}</h2>
            <p className="mb-3 mt-1.5 text-stone">{fitsLabel(p)}</p>
            <Rating rating={p.rating} />
            <Price product={p} className="mb-4 text-xl" />
            <p className="mb-6">{p.copy}</p>
            <div className="mt-auto flex items-center gap-3"><AddButton product={p} className="flex-1" /><WishButton product={p} /></div>
            <div className="mt-4 flex flex-wrap items-center gap-x-5"><Link to={`products/${p.id}`} className="link">View full details</Link></div>
            <SampleNote className="mt-3" />
          </div>
        </div>
      )}
    </Overlay>
  )
}

function Notice() {
  const { notice, panel, setPanel } = useStore()
  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-4 z-40 flex justify-center" role="status">
      <AnimatePresence>
        {notice && panel !== 'cart' && (
          <motion.div key={notice.key} className="pointer-events-auto flex items-center gap-4 bg-coal px-5 py-2 text-white shadow-2xl ring-1 ring-line" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.35, ease }}>
            <span className="py-1.5">{notice.text}</span>
            {/added to cart$/.test(notice.text) && <button type="button" className="link flex-none" onClick={() => setPanel('cart')}>View cart</button>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Panels() {
  const { path } = useRouter()
  const { setPanel, setQuickView } = useStore()
  useEffect(() => { setPanel(null); setQuickView(null) }, [path, setPanel, setQuickView])
  return <><Cart /><Search /><QuickView /><Notice /></>
}
