import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { announcements } from '../data/site'
import { bikes } from '../data/catalogue'
import { Link, useRouter } from '../lib/router'
import { useStore } from '../lib/store'
import { ease } from './Motion'
import Icon from './Icon'
import Img from './Img'
import Logo from './Logo'
import Overlay from './Overlay'

export const nav = [
  { name: 'Home', to: '' },
  { name: 'Bikes', to: 'bikes', children: bikes },
  { name: 'New arrivals', to: 'new-arrivals' },
  { name: 'Categories', to: 'categories' },
  { name: 'About', to: 'about' },
]
const isActive = (path, to) => (to ? path === to || path.startsWith(`${to}/`) : path === '')

export function Announcement() {
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const still = useReducedMotion()
  useEffect(() => {
    if (hold || still) return
    const t = setInterval(() => setI((n) => (n + 1) % announcements.length), 4200)
    return () => clearInterval(t)
  }, [hold, still])
  return (
    <div className="relative z-10 h-9 overflow-hidden bg-slate text-center text-[0.9rem] font-medium leading-9" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.p key={i} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.5, ease }}>{announcements[i]}</motion.p>
      </AnimatePresence>
    </div>
  )
}

function BikesMenu({ active }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const timer = useRef()
  const { path } = useRouter()
  useEffect(() => setOpen(false), [path])
  useEffect(() => () => clearTimeout(timer.current), [])
  const hover = (v) => (e) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(v), v ? 60 : 180)
  }
  return (
    <div ref={root} className="relative" onPointerEnter={hover(true)} onPointerLeave={hover(false)}
      onBlur={(e) => { if (!root.current.contains(e.relatedTarget)) setOpen(false) }}
      onKeyDown={(e) => { if (e.key === 'Escape') { setOpen(false); root.current.querySelector('button').focus() } }}>
      <button type="button" aria-expanded={open} aria-controls="bikes-menu" data-active={active || undefined} onClick={(e) => setOpen(e.detail === 0 || !matchMedia('(hover: hover)').matches ? !open : true)} className={`navlink flex h-[4.5rem] items-center gap-1 ${active ? 'text-race' : ''}`}>
        Bikes <Icon name="down" size={16} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id="bikes-menu" className="absolute left-1/2 top-full w-[34rem] origin-top bg-slate p-2 shadow-2xl"
            initial={{ opacity: 0, y: -10, x: '-50%', clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, y: 0, x: '-50%', clipPath: 'inset(0 0 0% 0)' }} exit={{ opacity: 0, y: -6, x: '-50%', clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.32, ease }}>
            <ul className="grid grid-cols-2 gap-2">
              {bikes.map((b) => (
                <li key={b.id}>
                  <Link to={`bikes/${b.id}`} className="group block overflow-hidden bg-coal">
                    <span className="block aspect-[4/3] overflow-hidden"><Img name={b.image} kind="scene" sizes="260px" className="h-full w-full object-cover object-[78%_50%] transition-transform duration-700 group-hover:scale-105" /></span>
                    <span className="block px-4 py-3 font-bold transition-colors group-hover:text-race">{b.make} {b.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Header() {
  const { path } = useRouter()
  const { count, wishlist, setPanel, panel } = useStore()
  const [solid, setSolid] = useState(false)
  // Pages that open on a light background always get the dark bar.
  const light = /^(products\/|categories\/|support|wishlist)/.test(path)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 48)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <>
      <header className={`sticky top-0 z-40 h-[4.5rem] transition-[background-color,box-shadow] duration-500 ${solid || light ? 'bg-coal shadow-[0_1px_0_#303338]' : 'bg-transparent'}`}>
        {!light && <div className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-coal/85 via-coal/50 to-transparent transition-opacity duration-300 ${solid ? 'opacity-0' : ''}`} />}
        <div className="wrap flex h-full items-center gap-3">
          <Link to="" className="flex h-11 items-center py-2" aria-label="GSH home"><Logo className="h-[1.6rem] w-auto sm:h-7" /></Link>
          <nav aria-label="Main" className="mx-auto hidden items-center gap-7 font-semibold lg:flex xl:gap-10">
            {nav.map((n) => n.children
              ? <BikesMenu key={n.name} active={isActive(path, n.to)} />
              : <Link key={n.name} to={n.to} data-active={isActive(path, n.to) || undefined} className={`navlink flex h-[4.5rem] items-center ${isActive(path, n.to) ? 'text-race' : ''}`}>{n.name}</Link>)}
          </nav>
          <div className="ml-auto flex items-center lg:ml-0">
            <button type="button" className="iconbtn" aria-label="Search products" onClick={() => setPanel('search')}><Icon name="search" /></button>
            <Link to="wishlist" className="iconbtn max-[22rem]:!hidden" aria-label={`Wishlist, ${wishlist.length} saved`}>
              <Icon name="heart" />
              {wishlist.length > 0 && <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-race" />}
            </Link>
            <button type="button" className="iconbtn" aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={() => setPanel('cart')}>
              <Icon name="cart" />
              {count > 0 && <motion.span key={count} initial={{ scale: 1.7 }} animate={{ scale: 1 }} className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-race px-1 text-[0.8rem] font-bold leading-none text-coal">{count}</motion.span>}
            </button>
            <button type="button" className="iconbtn -mr-2 lg:hidden" aria-label="Open menu" aria-expanded={panel === 'menu'} onClick={() => setPanel('menu')}><Icon name="menu" size={26} /></button>
          </div>
        </div>
      </header>
      <MobileMenu />
    </>
  )
}

function MobileMenu() {
  const { panel, setPanel } = useStore()
  const { path } = useRouter()
  const item = { hide: { opacity: 0, x: -28 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } } }
  const big = 'display block py-2.5 text-[1.9rem]'
  return (
    <Overlay open={panel === 'menu'} side="left" label="Menu" onClose={() => setPanel(null)} className="bg-coal">
      <div className="flex min-h-full flex-col px-5 pb-8">
        <div className="flex h-[4.5rem] items-center justify-between"><Logo className="h-[1.6rem] w-auto" /><button type="button" className="iconbtn -mr-2" aria-label="Close menu" onClick={() => setPanel(null)}><Icon name="close" size={26} /></button></div>
        <motion.ul initial="hide" animate="show" transition={{ staggerChildren: 0.06, delayChildren: 0.18 }} className="mt-4">
          {nav.map((n) => (
            <motion.li key={n.name} variants={item} className="border-b border-line">
              <Link to={n.to} className={`${big} ${isActive(path, n.to) ? 'text-race' : ''}`}>{n.name}</Link>
              {n.children && (
                <ul className="grid grid-cols-2 gap-2 pb-4">
                  {n.children.map((b) => (
                    <li key={b.id}><Link to={`bikes/${b.id}`} className="block bg-slate">
                      <Img name={b.image} kind="scene" sizes="50vw" className="aspect-[4/3] w-full object-cover object-[78%_50%]" />
                      <span className="block px-3 py-2.5 font-semibold">{b.name}</span></Link></li>
                  ))}
                </ul>
              )}
            </motion.li>
          ))}
          <motion.li variants={item} className="mt-5 flex flex-wrap gap-x-6 text-ash">
            <Link to="wishlist" className="py-2.5">Wishlist</Link><Link to="support/contact" className="py-2.5">Contact us</Link><Link to="support/faqs" className="py-2.5">FAQs</Link>
          </motion.li>
        </motion.ul>
      </div>
    </Overlay>
  )
}
