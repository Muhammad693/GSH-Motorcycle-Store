import { categories, products } from '../data/catalogue'
import { Link } from '../lib/router'
import { Rise } from '../components/Motion'
import PageHead from '../components/PageHead'
import Img from '../components/Img'
export default function Categories() {
  return (
    <>
      <PageHead trail={[['Home', ''], ['Categories']]} lines={['Pack for the', 'whole route.']} copy="Nine categories, all chosen for touring on the GS 150 and YBR 125."
        image={<><Img name="hero3" kind="scene" eager className="absolute inset-0 h-full w-full object-cover object-[70%_60%]" /><div className="shade-l absolute inset-0" /></>} />
      <div className="bg-white text-coal">
        <ul className="wrap grid gap-3 py-12 sm:grid-cols-2 sm:gap-5 sm:py-20 lg:grid-cols-3">
          {categories.map((c, i) => {
            const n = products.filter((p) => p.category === c.id).length
            return (
              <Rise as="li" key={c.id} delay={(i % 3) * 0.08}>
                <Link to={`categories/${c.id}`} className="group relative flex h-full items-center gap-2 overflow-hidden bg-mist sm:block">
                  <span className="block w-[38%] flex-none overflow-hidden sm:w-full"><Img name={c.image} sizes="(min-width:1024px) 420px, (min-width:640px) 50vw, 38vw" className="aspect-square w-full object-cover transition-transform duration-[0.9s] ease-out group-hover:scale-110 sm:aspect-[5/4]" /></span>
                  <span className="relative block p-4 sm:p-6 sm:pt-3">
                    <span className="block text-xl font-bold leading-tight">{c.name}</span>
                    <span className="mb-3 mt-1.5 block text-stone max-sm:text-[0.94rem]">{c.copy}</span>
                    <span className="link">Explore {n} products</span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-race transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </Rise>
            )
          })}
        </ul>
      </div>
    </>
  )
}
