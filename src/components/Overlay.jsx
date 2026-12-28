import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ease } from './Motion'

const FOCUSABLE = 'a[href],button:not([disabled]),input,select,[tabindex]:not([tabindex="-1"])'

const from = {
  right: { x: '100%' }, left: { x: '-100%' }, top: { y: '-100%' }, center: { opacity: 0, y: 40 },
}
const place = {
  right: 'inset-y-0 right-0 w-full max-w-[27rem]',
  left: 'inset-y-0 left-0 w-full sm:max-w-md',
  top: 'inset-x-0 top-0 max-h-full',
  center: 'inset-x-3 top-1/2 mx-auto max-h-[92svh] max-w-4xl',
}

function Panel({ label, side, onClose, className, children }) {
  const ref = useRef(null)
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    const back = document.activeElement
    const el = ref.current
    ;(el.querySelector('[data-autofocus]') || el).focus({ preventScroll: true })
    const gap = window.innerWidth - document.documentElement.clientWidth
    document.documentElement.style.overflow = 'hidden'
    document.body.style.paddingRight = gap ? `${gap}px` : ''
    const onKey = (e) => {
      if (e.key === 'Escape') close.current()
      if (e.key !== 'Tab') return
      const f = [...el.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null)
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === el)) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      document.body.style.paddingRight = ''
      if (back?.isConnected) back.focus({ preventScroll: true })
    }
  }, [])
  const center = side === 'center'
  return (
    <div className="fixed inset-0 z-50">
      <motion.div className="absolute inset-0 bg-coal/75" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={onClose} />
      <motion.div
        ref={ref} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}
        className={`absolute overflow-y-auto overscroll-contain outline-none ${place[side]} ${className}`}
        style={center ? { translateY: '-50%' } : undefined}
        initial={center ? { opacity: 0, scale: 0.96 } : from[side]}
        animate={center ? { opacity: 1, scale: 1 } : { x: 0, y: 0 }}
        exit={center ? { opacity: 0, scale: 0.97 } : from[side]}
        transition={{ duration: center ? 0.3 : 0.45, ease }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default function Overlay({ open, ...rest }) {
  return <AnimatePresence>{open && <Panel key="panel" {...rest} />}</AnimatePresence>
}
