import { siFacebook, siInstagram, siTiktok, siYoutube } from 'simple-icons'
import { site, supportPages } from '../data/site'
import { Link } from '../lib/router'
import { useStore } from '../lib/store'
import { nav } from './Header'
import Logo from './Logo'

const icons = { Instagram: siInstagram, Facebook: siFacebook, TikTok: siTiktok, YouTube: siYoutube }

function Social({ name }) {
  const { say } = useStore()
  const url = site.social[name]
  const glyph = <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icons[name].path} /></svg>
  const cls = 'grid h-11 w-11 place-items-center bg-slate transition-colors hover:bg-race hover:text-coal'
  return url
    ? <a className={cls} href={url} target="_blank" rel="noreferrer" aria-label={`GSH on ${name}`}>{glyph}</a>
    : <button type="button" className={cls} aria-label={`GSH on ${name}`} onClick={() => say(`The GSH ${name} page is coming soon`)}>{glyph}</button>
}

export default function Footer() {
  const list = (items) => <ul>{items.map(([name, to]) => <li key={name}><Link to={to} className="inline-block py-1.5 text-ash transition-colors hover:text-race">{name}</Link></li>)}</ul>
  return (
    <footer className="bg-coal">
      <div className="wrap grid gap-x-10 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.2fr_1.2fr] lg:py-20">
        <div>
          <Logo className="h-10 w-auto" />
          <p className="mt-5 max-w-[24ch] text-lg text-ash">Built for riders. Designed for every journey.</p>
        </div>
        <div><h2 className="mb-2 font-bold">Quick links</h2>{list(nav.map((n) => [n.name, n.to]))}</div>
        <div><h2 className="mb-2 font-bold">Customer support</h2>{list(Object.entries(supportPages).map(([k, p]) => [p.title, `support/${k}`]))}</div>
        <div><h2 className="mb-4 font-bold">Follow the ride</h2><div className="flex gap-2">{Object.keys(icons).map((n) => <Social key={n} name={n} />)}</div></div>
      </div>
      <div className="wrap border-t border-line py-6 text-[0.9rem] text-ash">
        <p>© {new Date().getFullYear()} GSH. Suzuki and Yamaha are trademarks of their owners, named here only to show which bikes our accessories fit.</p>
      </div>
    </footer>
  )
}
