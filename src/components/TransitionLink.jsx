import { Link } from 'react-router-dom'
import { useTransition } from '../providers/TransitionProvider'

export default function TransitionLink({ to, onClick, ...props }) {
  const transition = useTransition()
  return (
    <Link
      {...props}
      to={to}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
        event.preventDefault()
        transition?.navigateWithTransition(to)
      }}
    />
  )
}
