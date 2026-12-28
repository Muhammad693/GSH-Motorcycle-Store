// Responsive WebP. Files are public/images/<name>-<width>.webp
const sets = {
  scene: [800, 1280, 2048],
  banner: [800, 1280],
  portrait: [480, 832],
  product: [360, 720],
}
export default function Img({ name, kind = 'product', alt = '', sizes = '100vw', eager = false, className = '', ...rest }) {
  const base = `${import.meta.env.BASE_URL}images/${name}`
  const ws = sets[kind]
  const [w, h] = { scene: [2048, 1152], banner: [1280, 720], portrait: [832, 1040], product: [720, 720] }[kind]
  return (
    <img
      src={`${base}-${ws[1]}.webp`}
      srcSet={ws.map((n) => `${base}-${n}.webp ${n}w`).join(', ')}
      sizes={sizes} width={w} height={h} alt={alt} decoding="async"
      loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined}
      className={className} {...rest}
    />
  )
}
