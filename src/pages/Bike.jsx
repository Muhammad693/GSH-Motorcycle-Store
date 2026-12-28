import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { bikes, categories, categoryById, products } from '../data/catalogue'
import { Link } from '../lib/router'
import { useStore } from '../lib/store'
import { Lines, Rise, ease } from '../components/Motion'
import { Crumbs } from '../components/PageHead'
import Icon from '../components/Icon'
import Img from '../components/Img'
import Listing from '../components/Listing'
import Rail from '../components/Rail'

export default function Bike({ bike }) {
  const still = useReducedMotion()
  const { bike: mine, setBike, say } = useStore()
  const [category, setCategory] = useState(null)
  const [hot, setHot] = useState(null)
  const grid = useRef(null)
  const fits = products.filter((p) => p.fits.includes(bike.id))
  const best = fits.filter((p) => p.bestSeller)
  const related = fits.filter((p) => !p.bestSeller)
  const other = bikes.find((b) => b.id !== bike.id)
  const has = (id) => fits.some((p) => p.category === id)
  const pick = (id) => {
    setCategory(id)
    grid.current?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      <section className="relative -mt-[4.5rem] overflow-hidden bg-[#0e0f11] pt-[4.5rem]">
        <div className="relative mx-auto max-w-[110rem] lg:flex lg:min-h-[34rem] lg:items-end">
          <div className="wrap relative z-10 pt-8 lg:absolute lg:inset-y-0 lg:left-0 lg:right-0 lg:flex lg:flex-col lg:justify-center lg:pt-0 lg:pointer-events-none">
            <div className="lg:pointer-events-auto lg:w-[30%]">
              <Crumbs trail={[['Home', ''], ['Bikes', 'bikes'], [`${bike.make} ${bike.name}`]]} />
              <h1 className="sr-only">{bike.make} {bike.name} accessories</h1>
              <Rise as="p" onLoad delay={0.1} y={12} className="text-xl font-semibold" aria-hidden="true">{bike.make}</Rise>
              <Lines as="p" onLoad delay={0.2} className="d-hero whitespace-nowrap max-lg:!text-[clamp(3rem,15vw,6rem)] lg:!text-[clamp(2.9rem,4.7vw,5rem)]" lines={[bike.name]} aria-hidden="true" />
              <Rise as="p" onLoad delay={0.45} className="mt-4 max-w-[44ch] text-ash">{bike.intro}</Rise>
              <Rise as="dl" onLoad delay={0.6} className="mt-6 flex gap-7">
                {bike.facts.map(([k, v]) => <div key={k} className="flex flex-col-reverse"><dt className="text-[0.9rem] text-ash">{k}</dt><dd className="text-xl font-bold">{v}</dd></div>)}
              </Rise>
              <Rise onLoad delay={0.75} className="mt-7 px-1.5">
                <button type="button" aria-pressed={mine === bike.id} className={`btn ${mine === bike.id ? 'btn-line' : ''}`} onClick={() => { const on = mine !== bike.id; setBike(on ? bike.id : null); say(on ? `${bike.name} saved as your bike` : `${bike.name} is no longer your bike`) }}>
                  {mine === bike.id ? <><Icon name="check" size={18} /> This is my bike</> : 'Set as my bike'}
                </button>
              </Rise>
            </div>
          </div>
          {/* Bike photo with fitment points; the box keeps the photo's ratio so points stay on the parts */}
          <motion.div className="relative -ml-[36%] mt-2 aspect-video w-[136%] lg:ml-auto lg:mt-0 lg:w-[90%] lg:[mask-image:linear-gradient(90deg,transparent,#000_16%)] min-[110rem]:[mask-image:linear-gradient(90deg,transparent,#000_16%,#000_94%,transparent)]" initial={{ opacity: 0, x: still ? 0 : 160 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.25, ease, delay: 0.1 }}>
            <Img name={bike.image} kind="scene" eager alt={`${bike.make} ${bike.name}, right side`} className="h-full w-full object-cover" />
            {bike.points.map((pt, i) => {
              const c = categoryById(pt.category)
              if (!has(pt.category)) return null
              const open = hot === pt.category
              return (
                <motion.button key={pt.category} type="button" aria-label={`Show ${c.name.toLowerCase()} for this bike`} style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                  className={`absolute -ml-[22px] -mt-[22px] grid h-11 w-11 place-items-center ${open ? 'z-20' : 'z-10'}`}
                  initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 + i * 0.09, type: 'spring', stiffness: 320, damping: 18 }}
                  onPointerEnter={() => setHot(pt.category)} onPointerLeave={() => setHot(null)} onFocus={() => setHot(pt.category)} onBlur={() => setHot(null)} onClick={() => pick(pt.category)}>
                  <span className={`grid h-6 w-6 place-items-center rounded-full border-2 border-race transition-colors sm:h-7 sm:w-7 ${open ? 'bg-race text-coal' : 'bg-coal/70 text-race'}`}><Icon name="plus" size={14} strokeWidth="3" /></span>
                  <span className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap bg-race px-3 py-1 font-bold text-coal transition duration-200 lg:block ${pt.x > 60 ? 'right-11 origin-right' : 'left-11 origin-left'} ${open ? 'opacity-100' : 'scale-x-75 opacity-0'}`}>{c.name}</span>
                </motion.button>
              )
            })}
          </motion.div>
        </div>
        <p className="wrap relative mt-3 pb-6 text-ash lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:text-right">Tap a point on the bike to see what fits there.</p>
      </section>

      <div className="bg-white text-coal">
        <section ref={grid} className="wrap scroll-mt-[4.5rem] pt-14 sm:pt-20">
          <Lines className="d-section mb-6" lines={[`Fits your ${bike.name}`]} />
          <div className="rail mb-6 !gap-2 max-sm:-mx-4 max-sm:scroll-px-4 max-sm:px-4 sm:flex-wrap" role="group" aria-label="Product categories">
            {[{ id: null, name: 'Everything' }, ...categories.filter((c) => has(c.id))].map((c) => (
              <button key={c.name} type="button" className="chip" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
                {c.name} <span className="font-normal opacity-70">{c.id ? fits.filter((p) => p.category === c.id).length : fits.length}</span>
              </button>
            ))}
          </div>
          <Listing products={fits} fixedBike={bike.id} fixedCategory category={category} onCategory={setCategory} idPrefix={bike.id} />
        </section>
        <section className="wrap pt-20 sm:pt-28"><Rail title={`Best sellers for ${bike.name}`} products={best} /></section>
        <section className="wrap py-20 sm:py-28"><Rail title="Pairs well on tour" products={related} action={<Link to={`bikes/${other.id}`} className="link">Ride a {other.name}?</Link>} /></section>
      </div>
    </>
  )
}
