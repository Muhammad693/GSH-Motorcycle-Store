import { motion } from 'framer-motion'
import { bikes } from '../data/catalogue'
import { Link } from '../lib/router'
import { ease } from './Motion'
import Img from './Img'

export default function BikeCards() {
  return (
    <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
      {bikes.map((b, i) => (
        <motion.div key={b.id} initial={{ opacity: 0, x: i ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.85, ease }}>
          <Link to={`bikes/${b.id}`} className="group relative block h-full overflow-hidden bg-slate">
            <span className="block aspect-[4/3] overflow-hidden sm:aspect-[16/9.5]">
              <Img name={b.image} kind="scene" alt={`${b.make} ${b.name}`} sizes="(min-width:1024px) 1000px, 160vw" className="h-full w-full object-cover object-[84%_50%] transition-[transform,object-position] duration-[1.1s] ease-out group-hover:scale-[1.06] group-hover:object-[72%_50%]" />
            </span>
            <span className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 p-5 sm:p-7">
              <span className="block">
                <span className="block font-semibold text-ash">{b.make}</span>
                <span className="display block text-[clamp(1.9rem,4vw,3rem)]">{b.name}</span>
                <span className="mt-1.5 block max-w-[34ch] text-[#dadada]">{b.cardCopy}</span>
              </span>
              <span className="btn mx-1.5">Explore {b.name}</span>
            </span>
            {/* Border that draws itself around the card on hover */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <rect x="0" y="0" width="100%" height="100%" pathLength="1" fill="none" stroke="var(--color-race)" strokeWidth="6" strokeDasharray="1" className="transition-[stroke-dashoffset] duration-[1.1s] ease-out [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]" />
            </svg>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
