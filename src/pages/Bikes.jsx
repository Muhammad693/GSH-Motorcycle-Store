import PageHead from '../components/PageHead'
import BikeCards from '../components/BikeCards'
export default function Bikes() {
  return (
    <div className="bg-coal pb-20">
      <PageHead trail={[['Home', ''], ['Bikes']]} lines={['Which one', 'is yours?']} copy="Pick your motorcycle and see only the accessories listed for it." />
      <div className="wrap"><BikeCards /></div>
    </div>
  )
}
