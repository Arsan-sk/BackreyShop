import useImageFallback from '../../lib/useImageFallback'

export default function StoryPicture({ slot, alt, focalDesktop = { x: 50, y: 50 }, focalMobile = { x: 50, y: 50 }, fetchPriority = 'auto', loading = 'lazy', className = '' }) {
  const base = `/images/story/${slot}`
  const image = useImageFallback(`${base}-p-780.jpg`)

  if (image.src !== `${base}-p-780.jpg`) {
    return <img src={image.src} onError={image.onError} alt={alt} loading={loading} decoding="async" className={`h-full w-full object-cover ${className}`} />
  }

  return (
    <picture className={className}>
      <source media="(min-width:768px)" type="image/avif" srcSet={`${base}-l-768.avif 768w, ${base}-l-1280.avif 1280w, ${base}-l-1920.avif 1920w, ${base}-l-2560.avif 2560w`} sizes="100vw" />
      <source media="(min-width:768px)" type="image/webp" srcSet={`${base}-l-768.webp 768w, ${base}-l-1280.webp 1280w, ${base}-l-1920.webp 1920w, ${base}-l-2560.webp 2560w`} sizes="100vw" />
      <source type="image/avif" srcSet={`${base}-p-480.avif 480w, ${base}-p-780.avif 780w, ${base}-p-1170.avif 1170w`} sizes="100vw" />
      <source type="image/webp" srcSet={`${base}-p-480.webp 480w, ${base}-p-780.webp 780w, ${base}-p-1170.webp 1170w`} sizes="100vw" />
      <img
        src={`${base}-p-780.jpg`}
        alt={alt}
        width="780"
        height="1387"
        loading={loading}
        decoding="async"
        fetchpriority={fetchPriority}
        onError={image.onError}
        className="h-full w-full object-cover"
        style={{ '--focal-mobile-x': `${focalMobile.x}%`, '--focal-mobile-y': `${focalMobile.y}%`, '--focal-desktop-x': `${focalDesktop.x}%`, '--focal-desktop-y': `${focalDesktop.y}%`, objectPosition: `var(--focal-mobile-x) var(--focal-mobile-y)` }}
      />
    </picture>
  )
}
