import { motion } from 'framer-motion'
import { categories } from '../data/catalogue'
import { Link } from '../lib/router'
import { ease } from './Motion'
import Img from './Img'

// Round category thumbnails; the outline draws like a wheel turning on hover.
export default function CategoryRing() {
  return (
    <ul className="grid grid-cols-3 gap-x-3 gap-y-8 sm:gap-x-8 lg:grid-cols-9 lg:gap-x-4 xl:gap-x-6">
      {categories.map((c, i) => (
        <motion.li key={c.id} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55, ease, delay: (i % 9) * 0.05 }}>
          <Link to={`categories/${c.id}`} className="group block text-center">
            <span className="relative mx-auto block max-w-[11rem]">
              <span className="block overflow-hidden rounded-full bg-mist"><Img name={c.image} sizes="(min-width:1024px) 140px, 30vw" className="aspect-square w-full scale-[0.86] object-cover transition-transform duration-700 ease-out group-hover:scale-100" /></span>
              <svg viewBox="0 0 100 100" className="absolute -inset-1.5 -rotate-90" aria-hidden="true"><circle cx="50" cy="50" r="48.500" pathLength="1" fill="none" stroke="var(--color-race)" strokeWidth="2.200" strokeDasharray="1" className="transition-[stroke-dashoffset] duration-700 [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]" /></svg>
            </span>
            <span className="mt-4 block text-[0.92rem] font-bold leading-tight sm:text-base lg:min-h-[2.5em] lg:text-[0.94rem]">{c.name}</span>
            <span className="mt-1 inline-block text-[0.88rem] text-stone underline decoration-race decoration-2 underline-offset-4">Explore</span>
          </Link>
        </motion.li>
      ))}
    </ul>
  )
}
