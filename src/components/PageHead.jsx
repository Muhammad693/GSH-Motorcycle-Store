import { Link } from '../lib/router'
import { Lines, Rise } from './Motion'

export function Crumbs({ trail, dark = true }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-4 text-[0.94rem] ${dark ? 'text-ash' : 'text-stone'}`}>
      <ol className="flex flex-wrap gap-x-2">
        {trail.map(([name, to], i) => (
          <li key={name} className="flex gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {to != null ? <Link to={to} className="underline-offset-4 hover:underline">{name}</Link> : <span aria-current="page">{name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default function PageHead({ trail, lines, copy, image, narrow }) {
  return (
    <header className="relative -mt-[4.5rem] overflow-hidden bg-coal pt-[4.5rem]">
      {image}
      <div className={`wrap relative flex flex-col justify-end pb-10 pt-12 sm:pb-14 ${image ? 'min-h-[clamp(17rem,36vw,27rem)]' : ''}`}>
        {trail && <Crumbs trail={trail} />}
        <Lines as="h1" onLoad className={`d-page ${narrow ? 'md:max-w-[56%] md:!text-[clamp(2.2rem,4.6vw,4rem)]' : ''}`} lines={lines} delay={0.1} />
        {copy && <Rise as="p" onLoad delay={0.4} className="mt-4 max-w-[46ch] text-lg text-ash">{copy}</Rise>}
      </div>
    </header>
  )
}
