import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Link } from '../lib/router'
import { Drift, Lines, Rise, Wipe } from '../components/Motion'
import Img from '../components/Img'
import { ContactDetails } from './Support'
import { Reasons } from './Home'

// Words brighten as they are scrolled past.
function Philosophy() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = 'You do not need a big engine to go a long way. You need a bike you trust, gear that stays put, and a reason to leave early.'.split(' ')
  return (
    <p ref={ref} className="display text-[clamp(1.7rem,4.4vw,3.6rem)] !leading-[1.08]">
      {words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={still}>{w}</Word>)}
    </p>
  )
}
function Word({ progress, range, still, children }) {
  const opacity = useTransform(progress, range, [0.32, 1])
  return <motion.span style={{ opacity: still ? 1 : opacity }}>{children} </motion.span>
}

export default function About() {
  return (
    <>
      <section className="relative -mt-[4.5rem] overflow-hidden bg-coal">
        <Drift range={60} className="absolute inset-0"><Img name="hero1" kind="scene" eager className="h-full w-full object-cover object-[80%_50%]" /></Drift>
        <div className="shade-l absolute inset-0" /><div className="shade-b absolute inset-0 lg:hidden" />
        <div className="wrap relative flex min-h-[min(44rem,88svh)] flex-col justify-end pb-16 pt-36">
          <Lines as="h1" onLoad delay={0.15} className="d-hero" lines={['Small bikes.', 'Long roads.']} />
          <Rise as="p" onLoad delay={0.55} className="mt-5 max-w-[46ch] text-lg text-[#dadada]">GSH makes touring gear for the motorcycles people actually ride every day.</Rise>
        </div>
      </section>

      <section className="bg-white text-coal">
        <div className="wrap grid items-center gap-10 py-16 sm:py-28 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <Wipe className="overflow-hidden"><Img name="workshop" kind="portrait" alt="Hands bolting a luggage rack to a motorcycle in a workshop" sizes="(min-width:1024px) 560px, 100vw" className="w-full" /></Wipe>
          <div>
            <Lines className="d-section" lines={['Most touring gear is built for big bikes.']} />
            <Rise delay={0.15} className="mt-6 max-w-[56ch] space-y-4 text-lg">
              <p>Racks that do not line up. Boxes wider than the handlebar. Riders of 125s and 150s have been drilling, bending and strapping their way around the problem for years.</p>
              <p>GSH starts from the other end. We take two motorcycles, the Suzuki GS 150 and the Yamaha YBR 125, and build the collection around them.</p>
            </Rise>
          </div>
        </div>
      </section>

      <section className="bg-coal py-24 sm:py-36"><div className="wrap max-w-[72rem]"><h2 className="sr-only">Brand philosophy</h2><Philosophy /></div></section>

      <section className="bg-white text-coal">
        <div className="wrap grid items-center gap-10 py-16 sm:py-28 lg:grid-cols-[6fr_5fr] lg:gap-20">
          <div className="space-y-12 max-lg:order-2">
            <div><Lines className="d-section" lines={['Our mission']} /><Rise as="p" delay={0.1} className="mt-4 max-w-[54ch] text-lg">Bring together practical, reliable and rider-focused accessories that make every journey better, from the daily commute to a week in the mountains.</Rise></div>
            <div><Lines className="d-section" lines={['Our vision']} /><Rise as="p" delay={0.1} className="mt-4 max-w-[54ch] text-lg">A rider on any everyday motorcycle should be able to pack up on Friday and trust everything bolted to the bike by Sunday night.</Rise></div>
          </div>
          <Wipe className="overflow-hidden"><Img name="chai" kind="portrait" alt="Two glasses of chai and a helmet on a table, loaded motorcycles behind" sizes="(min-width:1024px) 560px, 100vw" className="w-full" /></Wipe>
        </div>
      </section>

      <section className="bg-slate py-16 sm:py-24"><div className="wrap"><Lines className="d-section mb-10" lines={['Why riders choose GSH']} /><Reasons dark /></div></section>

      <section className="bg-coal py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div><Lines className="d-section" lines={['Talk to us']} /><p className="mt-4 max-w-[42ch] text-lg text-ash">Not sure if a part fits? Tell us your bike and year.</p><div className="mt-7 flex flex-wrap gap-5 px-1.5"><Link to="bikes" className="btn">Shop by bike</Link></div></div>
          <ContactDetails dark />
        </div>
      </section>
    </>
  )
}
