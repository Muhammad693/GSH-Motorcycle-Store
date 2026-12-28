import { site } from '../data/site'
export default function SampleNote({ className = '' }) {
  if (!site.sampleCatalogue) return null
  return <p className={`text-[0.88rem] text-stone ${className}`}>Sample catalogue: products, prices, badges and fitment are placeholders until GSH confirms them.</p>
}
