export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]
export const EASE_IN_OUT_QUART = [0.76, 0, 0.24, 1]
export const EASE_HOVER = [0.25, 1, 0.5, 1]
export const DUR = { micro: 0.25, ui: 0.6, section: 1.0, route: 0.7 }
export const STAGGER = 0.05

export const motionVariants = {
  maskWord: { initial: { y: '110%' }, animate: { y: '0%' } },
  riseFade: { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } },
  imageUnveil: { initial: { clipPath: 'inset(0 0 100% 0 round 20px)' }, animate: { clipPath: 'inset(0 0 0 0 round 20px)' } },
}

