import { motion } from 'framer-motion'
import { EASE_OUT_EXPO } from '../../lib/motion'

export default function MaskText({ text, as: Tag = 'span', className = '', stagger = 0.04, once = true }) {
  const words = text.split(' ')
  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="mr-[0.23em] inline-block overflow-hidden align-bottom">
          <motion.span className="inline-block" initial={{ y: '110%' }} whileInView={{ y: '0%' }} viewport={{ once }} transition={{ duration: 0.9, delay: index * stagger, ease: EASE_OUT_EXPO }}>
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
