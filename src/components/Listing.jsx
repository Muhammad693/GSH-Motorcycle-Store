import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { bikes, categories } from '../data/catalogue'
import ProductCard from './ProductCard'
import SampleNote from './SampleNote'
import { ease } from './Motion'

const sorts = {
  featured: ['Featured', (a, b) => b.bestSeller - a.bestSeller],
  newest: ['New first', (a, b) => b.isNew - a.isNew],
  low: ['Price, low to high', (a, b) => a.price - b.price],
  high: ['Price, high to low', (a, b) => b.price - a.price],
  name: ['Name, A to Z', (a, b) => a.name.localeCompare(b.name)],
}

// Filterable, sortable product grid. Hide a filter by fixing it from outside (`fixedBike`, `fixedCategory`).
export default function Listing({ products, fixedBike, fixedCategory, category: controlled, onCategory, idPrefix = 'list' }) {
  const [bike, setBike] = useState(null)
  const [own, setOwn] = useState(null)
  const [offers, setOffers] = useState(false)
  const [sort, setSort] = useState('featured')
  const category = onCategory ? controlled : own
  const setCategory = onCategory || setOwn

  const pool = useMemo(() => products.filter((p) => !fixedBike || p.fits.includes(fixedBike)), [products, fixedBike])
  const shown = useMemo(
    () => pool.filter((p) => (!bike || p.fits.includes(bike)) && (!category || p.category === category) && (!offers || p.was)).sort(sorts[sort][1]),
    [pool, bike, category, offers, sort],
  )
  const cats = categories.filter((c) => pool.some((p) => p.category === c.id))
  const reset = () => { setBike(null); setCategory(null); setOffers(false) }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2.5 border-b border-rule pb-5">
        {!fixedBike && (
          <div role="group" aria-label="Filter by bike" className="flex flex-wrap gap-2">
            {[{ id: null, name: 'All bikes' }, ...bikes].map((b) => (
              <button key={b.name} type="button" className="chip" aria-pressed={bike === b.id} onClick={() => setBike(b.id)}>{b.name}</button>
            ))}
          </div>
        )}
        <button type="button" className="chip" aria-pressed={offers} onClick={() => setOffers(!offers)}>Offers only</button>
        <div className={`flex flex-wrap gap-2.5 lg:ml-auto lg:w-auto lg:flex-none ${fixedBike ? 'min-w-0 flex-1' : 'w-full'}`}>
          {!fixedCategory && (
            <select id={`${idPrefix}-category`} aria-label="Category" className="field min-w-0 flex-1 lg:flex-none" value={category || ''} onChange={(e) => setCategory(e.target.value || null)}>
              <option value="">All categories</option>
              {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          )}
          <select id={`${idPrefix}-sort`} aria-label="Sort products" className="field min-w-0 flex-1 lg:flex-none" value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(sorts).map(([k, [label]]) => <option key={k} value={k}>{label}</option>)}
          </select>
        </div>
      </div>
      <div className="mb-5 flex flex-wrap justify-between gap-x-6 gap-y-1">
        <p role="status" className="font-semibold">{shown.length} {shown.length === 1 ? 'product' : 'products'}</p>
        <SampleNote />
      </div>
      {shown.length ? (
        <motion.ul layout className="grid grid-cols-1 gap-3 min-[21rem]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.li key={p.id} layout exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.4, ease }}>
                <ProductCard product={p} index={i} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="bg-mist px-6 py-14 text-center">
          <p className="mb-5 text-lg font-semibold">Nothing matches those filters.</p>
          <button type="button" className="btn btn-dark" onClick={reset}>Clear filters</button>
        </div>
      )}
    </div>
  )
}
