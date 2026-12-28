import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { productById, bikeById } from '../data/catalogue'

const KEY = 'gsh-store-v1'
const load = () => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY)) || {}
    return {
      cart: (s.cart || []).filter((l) => productById(l.id) && l.qty > 0),
      wishlist: (s.wishlist || []).filter(productById),
      bike: bikeById(s.bike) ? s.bike : null,
    }
  } catch {
    return { cart: [], wishlist: [], bike: null }
  }
}

const StoreContext = createContext(null)
export const useStore = () => useContext(StoreContext)

export function StoreProvider({ children }) {
  const [saved, setSaved] = useState(load)
  const [panel, setPanel] = useState(null) // 'cart' | 'search' | 'menu'
  const [quickView, setQuickView] = useState(null)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(saved)) } catch { /* private mode: keep going in memory */ }
  }, [saved])

  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(null), 3200)
    return () => clearTimeout(t)
  }, [notice])

  const say = useCallback((text) => setNotice({ text, key: Date.now() }), [])
  const addToCart = useCallback((id, qty = 1) => setSaved((s) => {
    const has = s.cart.some((l) => l.id === id)
    return { ...s, cart: has ? s.cart.map((l) => (l.id === id ? { ...l, qty: Math.min(99, l.qty + qty) } : l)) : [...s.cart, { id, qty }] }
  }), [])
  const setQty = useCallback((id, qty) => setSaved((s) => ({ ...s, cart: qty < 1 ? s.cart.filter((l) => l.id !== id) : s.cart.map((l) => (l.id === id ? { ...l, qty: Math.min(99, qty) } : l)) })), [])
  const toggleWish = useCallback((id) => setSaved((s) => ({ ...s, wishlist: s.wishlist.includes(id) ? s.wishlist.filter((w) => w !== id) : [...s.wishlist, id] })), [])
  const setBike = useCallback((bike) => setSaved((s) => ({ ...s, bike })), [])

  const value = useMemo(() => {
    const lines = saved.cart.map((l) => ({ ...l, product: productById(l.id) }))
    return {
      ...saved, lines, panel, quickView, notice,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      setPanel, setQuickView, say, addToCart, setQty, toggleWish, setBike,
    }
  }, [saved, panel, quickView, notice, say, addToCart, setQty, toggleWish, setBike])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

const fmt = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 })
export const money = (n) => `Rs ${fmt.format(n)}`
