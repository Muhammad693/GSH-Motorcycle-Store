import { products } from '../data/catalogue'
import PageHead from '../components/PageHead'
import Listing from '../components/Listing'
import Img from '../components/Img'
import { Wipe } from '../components/Motion'
export default function NewArrivals() {
  return (
    <>
      <PageHead trail={[['Home', ''], ['New arrivals']]} lines={['Fresh off', 'the bench.']} copy="The latest additions to the GSH touring collection."
        image={<><Wipe onLoad className="absolute inset-0"><Img name="promo2" kind="banner" eager className="h-full w-full object-cover object-right opacity-60 sm:opacity-100" /></Wipe><div className="shade-l absolute inset-0" /></>} />
      <div className="bg-white text-coal"><div className="wrap pb-20 pt-10 sm:pb-28"><Listing products={products.filter((p) => p.isNew)} idPrefix="new" /></div></div>
    </>
  )
}
