import { useEffect } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { RouterProvider, useRouter } from './lib/router'
import { StoreProvider } from './lib/store'
import { bikeById, categoryById, productById } from './data/catalogue'
import { supportPages } from './data/site'
import Header, { Announcement } from './components/Header'
import Footer from './components/Footer'
import Panels from './components/Panels'
import { ease } from './components/Motion'
import Home from './pages/Home'
import Bikes from './pages/Bikes'
import Bike from './pages/Bike'
import NewArrivals from './pages/NewArrivals'
import Categories from './pages/Categories'
import Category from './pages/Category'
import Product from './pages/Product'
import About from './pages/About'
import Support from './pages/Support'
import Wishlist from './pages/Wishlist'
import NotFound from './pages/NotFound'

// path -> [title, description, page]
function match(path) {
  const [top, id, extra] = path.split('/')
  const found = !extra && {
    '': () => !id && ['Motorcycle Touring Accessories', 'Touring accessories for the Suzuki GS 150 and Yamaha YBR 125: luggage, crash protection, lights, phone mounts and riding comfort.', <Home />],
    bikes: () => {
      if (!id) return ['Shop by bike', 'Pick your motorcycle and see the accessories that fit it.', <Bikes />]
      const b = bikeById(id)
      return b && [`${b.make} ${b.name} accessories`, `Touring accessories for the ${b.make} ${b.name}.`, <Bike bike={b} />]
    },
    'new-arrivals': () => !id && ['New arrivals', 'The latest touring accessories from GSH.', <NewArrivals />],
    categories: () => {
      if (!id) return ['Categories', 'Browse all GSH touring accessories by category.', <Categories />]
      const c = categoryById(id)
      return c && [c.name, c.copy, <Category category={c} />]
    },
    products: () => { const p = productById(id); return p && [p.name, p.copy, <Product product={p} />] },
    about: () => !id && ['About', 'Why GSH exists, and who it is for.', <About />],
    wishlist: () => !id && ['Wishlist', 'Accessories you saved.', <Wishlist />],
    support: () => supportPages[id] && [supportPages[id].title, `${supportPages[id].title} for GSH customers.`, <Support page={id} />],
  }[top]?.()
  return found || ['Page not found', 'This page does not exist.', <NotFound />]
}

const page = {
  enter: (d) => ({ opacity: 0, x: 36 * d }),
  rest: { opacity: 1, x: 0, transition: { duration: 0.45, ease } },
  leave: (d) => ({ opacity: 0, x: -24 * d, transition: { duration: 0.22, ease: 'easeIn' } }),
}

function Shell() {
  const { path, dir, restore } = useRouter()
  const [title, description, element] = match(path)
  useEffect(() => {
    document.title = `${title} | GSH`
    document.querySelector('meta[name=description]')?.setAttribute('content', description)
  }, [title, description])
  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus() }} className="fixed left-3 top-3 z-[60] -translate-y-24 bg-race px-4 py-2 font-bold text-coal focus:translate-y-0">Skip to content</a>
      <Announcement />
      <Header />
      <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
        <AnimatePresence mode="wait" custom={dir} onExitComplete={() => window.scrollTo(0, restore)}>
          <motion.div key={path} custom={dir} variants={page} initial="enter" animate="rest" exit="leave" className="min-h-[70svh]">{element}</motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <Panels />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider><StoreProvider><Shell /></StoreProvider></RouterProvider>
    </MotionConfig>
  )
}
