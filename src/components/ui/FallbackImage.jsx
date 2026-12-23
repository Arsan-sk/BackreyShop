import useImageFallback from '../../lib/useImageFallback'

export default function FallbackImage({ src, ...props }) {
  const image = useImageFallback(src)
  return <img decoding="async" {...props} {...image} />
}
