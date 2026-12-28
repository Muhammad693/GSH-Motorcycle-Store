import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { site, supportPages } from '../data/site'
import { Link } from '../lib/router'
import { Lines, Rise, ease } from '../components/Motion'
import Icon from '../components/Icon'

export function ContactDetails({ dark = false }) {
  const rows = [
    ['Email', site.email, `mailto:${site.email}`],
    ['Phone', site.phone, `tel:${site.phone}`],
    ['WhatsApp', site.whatsapp, `https://wa.me/${site.whatsapp.replace(/\D/g, '')}`],
    ['Address', site.address, null],
  ]
  return (
    <dl className={`border-t ${dark ? 'border-line' : 'border-rule'}`}>
      {rows.map(([k, v, href]) => (
        <div key={k} className={`flex gap-6 border-b py-4 ${dark ? 'border-line' : 'border-rule'}`}>
          <dt className="w-28 flex-none font-bold">{k}</dt>
          <dd className={v ? 'break-words' : dark ? 'text-ash' : 'text-stone'}>{v ? (href ? <a href={href} className="underline decoration-race decoration-2 underline-offset-4">{v}</a> : v) : 'To be added before launch'}</dd>
        </div>
      ))}
    </dl>
  )
}

const faqs = [
  ['How do I know if a part fits my bike?', 'Every product page lists the bikes it fits. You can also open your bike’s page, where only the accessories listed for it are shown.'],
  ['Do you have accessories for other motorcycles?', 'Not yet. The collection covers the Suzuki GS 150 and Yamaha YBR 125.'],
  ['Can I save things for later?', 'Yes. Tap the heart on any product to add it to your wishlist. Your wishlist and cart are kept on the device you are using.'],
  ['Can I order online now?', 'You can fill a cart, but online payment is not connected yet, so no order will be placed.'],
]
function Faqs() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-rule">
      {faqs.map(([q, a], i) => (
        <li key={q} className="border-b border-rule">
          <h2><button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-bold">{q}<Icon name="down" className={`flex-none transition-transform duration-300 ${open === i ? 'rotate-180 text-race' : ''}`} /></button></h2>
          <AnimatePresence initial={false}>{open === i && <motion.div id={`faq-${i}`} className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}><p className="max-w-[60ch] pb-6 text-stone">{a}</p></motion.div>}</AnimatePresence>
        </li>
      ))}
    </ul>
  )
}

// Policies GSH still has to decide are listed as open points, not guessed.
const Draft = ({ intro, points }) => (
  <>
    <p className="max-w-[60ch] text-lg">{intro}</p>
    <ul className="mt-6 border-t border-rule">{points.map((p) => <li key={p} className="flex justify-between gap-6 border-b border-rule py-4"><b>{p}</b><span className="text-right text-stone">To be confirmed</span></li>)}</ul>
  </>
)
const body = {
  contact: <><p className="mb-6 max-w-[60ch] text-lg">Tell us your bike, its year and what you want to fit. That is usually enough for a straight answer.</p><ContactDetails /></>,
  shipping: <Draft intro="Selected orders ship free. The full delivery terms will be published here before the store opens." points={['Delivery areas', 'Delivery times', 'Shipping charges', 'Which orders ship free']} />,
  returns: <Draft intro="The return and refund terms will be published here before the store opens." points={['Return period', 'Condition of returned parts', 'Who pays return shipping', 'Refund method and timing']} />,
  faqs: <Faqs />,
}

export default function Support({ page }) {
  return (
    <div className="bg-white text-coal">
      <div className="wrap grid gap-8 pb-24 pt-10 sm:pt-16 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <nav aria-label="Customer support" className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:pt-3">
          {Object.entries(supportPages).map(([k, p]) => <Link key={k} to={`support/${k}`} className={`py-2.5 font-semibold max-lg:border max-lg:border-rule max-lg:px-3 lg:border-l-4 lg:pl-4 ${k === page ? 'border-race max-lg:!border-race' : 'border-rule text-stone hover:text-coal'}`}>{p.title}</Link>)}
        </nav>
        <div className="max-w-3xl"><Lines as="h1" onLoad className="d-page mb-8" lines={[supportPages[page].title]} /><Rise onLoad delay={0.25}>{body[page]}</Rise></div>
      </div>
    </div>
  )
}
