import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export const ease = [0.16, 0.8, 0.24, 1]
const view = { once: true, amount: 0.2 }

// Headline whose lines rise out of a mask, one after another. `lines` may hold strings or nodes.
export function Lines({ as = 'h2', lines, className = '', delay = 0, onLoad = false, ...rest }) {
  const Tag = motion[as]
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: view }
  return (
    <Tag className={`display ${className}`} initial="hide" {...trigger} transition={{ staggerChildren: 0.11, delayChildren: delay }} {...rest}>
      {lines.map((line, i) => (
        <span key={i} className="-mx-[0.12em] block overflow-hidden px-[0.12em] pb-[0.09em] -mb-[0.09em]">
          <motion.span className="block" variants={{ hide: { y: '108%' }, show: { y: 0, transition: { duration: 0.85, ease } } }}>
            {line}{' '}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function Rise({ as = 'div', delay = 0, y = 26, onLoad = false, children, ...rest }) {
  const Tag = motion[as]
  const trigger = onLoad ? { animate: { opacity: 1, y: 0 } } : { whileInView: { opacity: 1, y: 0 }, viewport: view }
  return <Tag initial={{ opacity: 0, y }} {...trigger} transition={{ duration: 0.7, ease, delay }} {...rest}>{children}</Tag>
}

// Image that wipes open along the logo's lean.
export function Wipe({ children, className = '', delay = 0, onLoad = false }) {
  const open = { clipPath: 'polygon(0% 0%, 130% 0%, 100% 100%, 0% 100%)' }
  // The outer box is what gets observed: a clipped element never counts as "in view".
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.15 } }
  return (
    <motion.div className={className} initial="hide" {...trigger}>
      <motion.div className="h-full" variants={{ hide: { clipPath: 'polygon(0% 0%, 12% 0%, 0% 100%, 0% 100%)' }, show: { ...open, transition: { duration: 1.1, ease, delay } } }}>
        {children}
      </motion.div>
    </motion.div>
  )
}

// Slow drift of a background relative to the scroll. `range` in px each way.
export function Drift({ range = 50, className = '', children }) {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [-range, range])
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y, top: -range, bottom: -range }} className="absolute inset-x-0">{children}</motion.div>
    </div>
  )
}
