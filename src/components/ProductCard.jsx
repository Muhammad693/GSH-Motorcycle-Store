import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore, money } from '../lib/store'
import { Link } from '../lib/router'
import { fitsLabel } from '../data/catalogue'
import { ease } from './Motion'
import Icon from './Icon'
import Img from './Img'

export function Price({ product, className = '' }) {
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2.5 ${className}`}>
      <span className="font-bold">{product.was && <span className="sr-only">Now </span>}{money(product.price)}</span>
      {product.was && <s className="text-[0.88em] text-stone"><span className="sr-only">Was </span>{money(product.was)}</s>}
    </p>
  )
}

export function Badges({ product }) {
  const list = [product.isNew && 'New', product.bestSeller && 'Best seller', product.was && 'Offer'].filter(Boolean).slice(0, 2)
  return list.map((b) => (
    <span key={b} className={`px-2 py-0.5 text-[0.82rem] font-bold leading-5 ${b === 'New' ? 'bg-race text-coal' : b === 'Offer' ? 'bg-white text-coal' : 'bg-coal text-white'}`}>{b}</span>
  ))
}

// Shown only when a product has real review data in the catalogue.
export function Rating({ rating }) {
  if (!rating) return null
  return <p className="text-sm text-stone">{rating.average} out of 5 ({rating.count})</p>
}

export function WishButton({ product, className = '' }) {
  const { wishlist, toggleWish } = useStore()
  const on = wishlist.includes(product.id)
  return (
    <button type="button" className={`iconbtn ${className}`} aria-pressed={on} aria-label={`${on ? 'Remove' : 'Save'} ${product.name} ${on ? 'from' : 'to'} wishlist`} onClick={() => toggleWish(product.id)}>
      <motion.span key={String(on)} initial={{ scale: on ? 0.4 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 480, damping: 12 }}>
        <Icon name="heart" fill={on ? 'var(--color-race)' : 'none'} stroke={on ? 'var(--color-race)' : 'currentColor'} />
      </motion.span>
    </button>
  )
}

export function AddButton({ product, qty = 1, className = '' }) {
  const { addToCart, say } = useStore()
  const [done, setDone] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <button
      type="button" className={`btn ${className}`} aria-label={`Add ${product.name} to cart`}
      onClick={() => {
        addToCart(product.id, qty)
        say(`${product.name} added to cart`)
        setDone(true)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setDone(false), 1500)
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={done ? 'done' : 'add'} className="flex items-center gap-2" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: 0.18 }}>
          {done ? <><Icon name="check" size={18} strokeWidth="2.6" /> Added</> : 'Add to cart'}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export default function ProductCard({ product, index = 0, sizes = '(min-width:1024px) 300px, 50vw' }) {
  const { setQuickView } = useStore()
  return (
    <motion.article
      className="group/card relative flex h-full flex-col bg-mist text-coal"
      initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease, delay: Math.min(index % 4, 3) * 0.08 }}
    >
      <div className="relative overflow-hidden">
        <Link to={`products/${product.id}`} tabIndex={-1} aria-hidden="true" className="block">
          <Img name={product.image} alt="" sizes={sizes} className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.07]" />
        </Link>
        <div className="pointer-events-none absolute left-0 top-3 flex flex-col items-start gap-1"><Badges product={product} /></div>
        <WishButton product={product} className="!absolute right-1 top-1" />
        <button type="button" onClick={() => setQuickView(product.id)} aria-label={`Quick view: ${product.name}`}
          className="absolute bottom-2 right-2 grid h-11 w-11 place-items-center rounded-full bg-white text-coal transition duration-300 hover:bg-race focus-visible:translate-y-0 focus-visible:opacity-100 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/card:translate-y-0 [@media(hover:hover)]:group-hover/card:opacity-100">
          <Icon name="eye" size={20} />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-4 pt-2 sm:px-4">
        <h3 className="font-semibold leading-snug"><Link to={`products/${product.id}`} className="decoration-race decoration-2 underline-offset-4 hover:underline">{product.name}</Link></h3>
        <p className="mb-2 mt-0.5 text-[0.88rem] text-stone">{fitsLabel(product)}</p>
        <Rating rating={product.rating} />
        <Price product={product} className="mb-3 mt-auto" />
        <AddButton product={product} className="btn-dark mx-1 !min-h-11 !px-2 text-[0.94rem]" />
      </div>
      <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-race transition-transform duration-500 group-hover/card:scale-x-100" />
    </motion.article>
  )
}
