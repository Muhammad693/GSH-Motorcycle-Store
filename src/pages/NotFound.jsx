import { Link } from '../lib/router'
import { Lines } from '../components/Motion'
export default function NotFound() {
  return (
    <div className="wrap flex min-h-[70svh] flex-col items-start justify-center py-20">
      <Lines as="h1" onLoad className="d-page" lines={['Wrong turn.']} />
      <p className="mb-7 mt-4 text-lg text-ash">This page does not exist. Head back to the main road.</p>
      <Link to="" className="btn ml-1.5">Go to homepage</Link>
    </div>
  )
}
