import { categories, products } from '../data/catalogue'
import { Link } from '../lib/router'
import PageHead from '../components/PageHead'
import Listing from '../components/Listing'
import Img from '../components/Img'
import { Lines, Wipe } from '../components/Motion'
export default function Category({ category }) {
  return (
    <>
      <PageHead trail={[['Home', ''], ['Categories', 'categories'], [category.name]]} lines={[category.name]} copy={category.copy}
        image={<Wipe onLoad delay={0.15} className="absolute bottom-0 right-0 top-[4.5rem] hidden w-[40%] md:block"><div className="h-full bg-mist [clip-path:polygon(6rem_0,100%_0,100%_100%,0_100%)]"><Img name={category.image} eager sizes="45vw" className="h-full w-full object-contain pl-16" /></div></Wipe>} narrow />
      <div className="bg-white text-coal">
        <div className="wrap pt-10"><Listing products={products.filter((p) => p.category === category.id)} fixedCategory={category.id} idPrefix="cat" /></div>
        <section className="wrap pb-20 pt-20">
          <Lines className="d-card mb-5" lines={['More categories']} />
          <ul className="flex flex-wrap gap-2.5">{categories.filter((c) => c.id !== category.id).map((c) => <li key={c.id}><Link to={`categories/${c.id}`} className="chip">{c.name}</Link></li>)}</ul>
        </section>
      </div>
    </>
  )
}
