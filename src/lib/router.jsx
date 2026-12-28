import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

// Small router with two address styles (see vite.config.js):
//   clean: /bikes/gs-150     static: #bikes--gs-150
const HASH = __HASH_ROUTES__
const clean = (s) => s.replace(/^\/+|\/+$/g, '')

export const hrefFor = (path) => (HASH ? `#${clean(path).replace('/', '--') || 'home'}` : `/${clean(path)}`)

const readPath = () => {
  if (!HASH) return clean(window.location.pathname)
  const h = window.location.hash.slice(1).replace('--', '/')
  return h === 'home' ? '' : clean(h)
}

const RouterContext = createContext(null)
const ORDER = ['', 'bikes', 'new-arrivals', 'categories', 'products', 'about', 'support', 'wishlist']
const rank = (p) => {
  const [top, sub] = p.split('/')
  return Math.max(0, ORDER.indexOf(top)) + (sub ? 0.5 : 0)
}

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(() => ({ path: readPath(), dir: 1, restore: 0 }))
  const scrolls = useRef(new Map())
  const pushed = useRef(false)
  const current = useRef(route.path)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    const onChange = () => {
      const path = readPath()
      if (path === current.current) return
      const dir = rank(path) >= rank(current.current) ? 1 : -1
      const restore = pushed.current ? 0 : scrolls.current.get(path) || 0
      pushed.current = false
      current.current = path
      setRoute({ path, dir, restore })
    }
    window.addEventListener(HASH ? 'hashchange' : 'popstate', onChange)
    window.addEventListener('gsh:navigate', onChange)
    // Remember where each page was, so Back returns to the same spot.
    let t
    const onScroll = () => {
      clearTimeout(t)
      const p = current.current
      t = setTimeout(() => p === current.current && scrolls.current.set(p, window.scrollY), 120)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener(HASH ? 'hashchange' : 'popstate', onChange)
      window.removeEventListener('gsh:navigate', onChange)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const navigate = useCallback((path) => {
    if (clean(path) === current.current) return window.scrollTo({ top: 0, behavior: 'smooth' })
    pushed.current = true
    if (HASH) window.location.hash = hrefFor(path)
    else {
      history.pushState(null, '', hrefFor(path))
      window.dispatchEvent(new Event('gsh:navigate'))
    }
  }, [])

  const value = useMemo(() => ({ ...route, navigate }), [route, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

export function Link({ to, onClick, ...rest }) {
  const { navigate, path } = useRouter()
  return (
    <a
      href={hrefFor(to)}
      aria-current={clean(to) === path ? 'page' : undefined}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
        e.preventDefault()
        navigate(to)
      }}
      {...rest}
    />
  )
}
