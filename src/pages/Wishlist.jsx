import { AnimatePresence, motion } from 'framer-motion'
import { productById } from '../data/catalogue'
import { Link } from '../lib/router'
import { useStore } from '../lib/store'
import { Lines } from '../components/Motion'
import ProductCard from '../components/ProductCard'
import SampleNote from '../components/SampleNote'
export default function Wishlist() {
  const { wishlist } = useStore()
  return (
    <div className="min-h-[70svh] bg-white text-coal">
      <div className="wrap pb-24 pt-10 sm:pt-16">
        <Lines as="h1" onLoad className="d-page mb-8" lines={['Wishlist']} />
        {wishlist.length ? (
          <>
            <ul className="grid grid-cols-1 gap-3 min-[21rem]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"><AnimatePresence mode="popLayout">{wishlist.map((id, i) => <motion.li key={id} layout exit={{ opacity: 0, scale: 0.92 }}><ProductCard product={productById(id)} index={i} /></motion.li>)}</AnimatePresence></ul>
            <SampleNote className="mt-6" />
          </>
        ) : (
          <><p className="mb-6 max-w-[46ch] text-lg text-stone">Nothing saved yet. Tap the heart on any product and it will wait for you here.</p><Link to="new-arrivals" className="btn btn-dark ml-1.5">See new arrivals</Link></>
        )}
      </div>
    </div>
  )
}
