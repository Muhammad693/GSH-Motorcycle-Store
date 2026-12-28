import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { heroSlides } from '../data/site'
import { products } from '../data/catalogue'
import { Link } from '../lib/router'
import { Drift, Lines, Rise } from '../components/Motion'
import BikeCards from '../components/BikeCards'
import CategoryRing from '../components/CategoryRing'
import Icon from '../components/Icon'
import Img from '../components/Img'
import Rail from '../components/Rail'
import SampleNote from '../components/SampleNote'

function Hero() {
  const still = useReducedMotion()
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(!still)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [0, 170])
  const textY = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [0, 70])
  useEffect(() => {
    if (!play) return
    const t = setTimeout(() => setI((n) => (n + 1) % heroSlides.length), 7000)
    return () => clearTimeout(t)
  }, [i, play])
  const slide = heroSlides[i]
  return (
    <section ref={ref} aria-label="Introduction" className="relative -mt-[4.5rem] flex h-[calc(100svh-2.25rem)] max-h-[60rem] min-h-[38rem] items-end overflow-hidden bg-coal lg:items-center">
      <motion.div style={{ y }} className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div key={slide.image} className="absolute inset-0 max-lg:bottom-[24%]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.3 }}>
            <motion.div className="h-full w-full" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 9, ease: [0.2, 0.5, 0.3, 1] }}>
              <Img name={slide.image} kind="scene" eager alt={slide.label} className="h-full w-full object-cover" style={{ objectPosition: slide.position }} />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="shade-b absolute inset-0 lg:hidden" /><div className="shade-l absolute inset-0 hidden lg:block" />
      <motion.div style={{ y: textY }} className="wrap relative pb-24 pt-28 lg:pb-16">
        <Rise as="p" onLoad delay={0.15} y={12} className="mb-3 text-lg font-semibold sm:text-xl">Gear up. Explore more.</Rise>
        <Lines as="h1" onLoad delay={0.3} className="d-hero" lines={['Built for', <>the <span className="text-race">open road.</span></>]} />
        <Rise as="p" onLoad delay={0.75} y={0} className="mt-5 max-w-[44ch] text-[1.06rem] text-[#dadada] sm:text-xl">Premium motorcycle touring accessories designed for riders who never stop exploring.</Rise>
        <Rise onLoad delay={0.95} y={44} className="mt-8 flex flex-wrap gap-x-5 gap-y-3 px-1.5">
          <Link to="categories" className="btn">Explore collection</Link>
          <Link to="bikes" className="btn btn-line">Shop by bike</Link>
        </Rise>
      </motion.div>
      <div className="wrap absolute inset-x-0 bottom-4 flex items-center gap-1 lg:bottom-7">
        <button type="button" className="iconbtn -ml-3" aria-label={play ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlay(!play)}><Icon name={play ? 'pause' : 'play'} size={18} /></button>
        {heroSlides.map((s, n) => (
          <button key={s.image} type="button" aria-label={`Show scene ${n + 1}: ${s.label}`} aria-current={n === i} onClick={() => setI(n)} className="grid h-11 w-14 place-items-center">
            <span className="block h-1 w-12 -skew-x-[30deg] overflow-hidden bg-white/35">
              {n === i && <motion.span key={`${i}${play}`} className="block h-full origin-left bg-race" initial={{ scaleX: play ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: play ? 7 : 0, ease: 'linear' }} />}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

function Promo({ image, title, copy, cta, to, delay }) {
  return (
    <Rise delay={delay} className="group relative flex min-h-[19rem] items-center overflow-hidden bg-coal text-white lg:min-h-[23rem]">
      <Img name={image} kind="banner" sizes="(min-width:1024px) 660px, 100vw" className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-r from-coal/85 via-coal/45 to-transparent max-sm:to-coal/45" />
      <div className="relative p-6 sm:p-10">
        <Lines className="d-card" lines={title} delay={0.2} />
        <p className="mb-6 mt-3 max-w-[30ch] text-[#dadada]">{copy}</p>
        <Link to={to} className="btn ml-1.5">{cta}</Link>
      </div>
    </Rise>
  )
}

const reasons = [
  ['quality', 'Premium quality', 'Materials picked for sun, dust and rain.'],
  ['helmet', 'Rider-focused design', 'Easy to fit, easy to reach with gloves on.'],
  ['route', 'Touring essentials', 'Only what earns its place on a long ride.'],
  ['support', 'Customer support', 'Fitment questions answered before you buy.'],
]
export function Reasons({ dark = false }) {
  return (
    <ul className={`grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 ${dark ? 'text-white' : ''}`}>
      {reasons.map(([icon, title, copy], i) => (
        <Rise as="li" key={title} delay={i * 0.09} className="flex gap-4">
          <Icon name={icon} size={38} strokeWidth="1.3" className="flex-none text-race" />
          <div><h3 className="font-bold leading-tight">{title}</h3><p className={`mt-1 ${dark ? 'text-ash' : 'text-stone'}`}>{copy}</p></div>
        </Rise>
      ))}
    </ul>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <section className="bg-coal pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="wrap">
          <Lines className="d-section mb-8" lines={['Find accessories for your bike']} />
          <BikeCards />
        </div>
      </section>
      <div className="bg-white text-coal">
        <section className="wrap pt-16 sm:pt-24">
          <Lines className="d-section mb-10 text-center" lines={['Explore our collection']} />
          <CategoryRing />
        </section>
        <section className="wrap pt-20 sm:pt-28">
          <Rail title="Rider favorites" products={products.filter((p) => p.bestSeller)} action={<Link to="categories" className="link">View all</Link>} />
          <SampleNote className="mt-5" />
        </section>
        <section className="wrap grid gap-4 pt-16 sm:gap-5 sm:pt-24 lg:grid-cols-2" aria-label="Collections">
          <Promo image="promo1" title={['Ready for your', 'next tour?']} copy="Upgrade your ride with essential touring accessories." cta="Explore collection" to="categories" />
          <Promo image="promo2" title={['New gear.', 'New adventures.']} copy="Discover the latest additions to GSH." cta="Shop new arrivals" to="new-arrivals" delay={0.1} />
        </section>
        <section className="wrap py-16 sm:py-24">
          <h2 className="sr-only">Why choose GSH?</h2>
          <Reasons />
        </section>
      </div>
      <section className="relative overflow-hidden bg-coal">
        <Drift range={70} className="absolute inset-0"><Img name="hero2" kind="scene" className="h-full w-full object-cover object-[70%_50%]" /></Drift>
        <div className="shade-l absolute inset-0" /><div className="absolute inset-0 bg-coal/35" />
        <div className="wrap relative flex min-h-[34rem] flex-col justify-center py-24 lg:min-h-[42rem]">
          <Lines className="d-page" lines={['More than a ride.', 'It’s a way of life.']} />
          <Rise as="p" delay={0.25} className="mt-6 max-w-[54ch] text-lg text-[#dadada]">At GSH, we believe every ride deserves the right equipment. From everyday journeys to long-distance adventures, we bring together practical, reliable, and rider-focused accessories to make every journey better.</Rise>
          <Rise delay={0.4} className="mt-8 px-1.5"><Link to="about" className="btn btn-line">Read our story</Link></Rise>
        </div>
        <div className="lane relative" />
      </section>
    </>
  )
}
