import { useEffect, useState } from 'react'

const FALLBACK_IMAGE = '/images/image-fallback.svg'

export default function useImageFallback(src) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  return {
    src: failed ? FALLBACK_IMAGE : src,
    onError: () => setFailed(true),
  }
}
