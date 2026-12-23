export default function ImageScrim({ variant = 'full' }) {
  const variants = {
    top: 'bg-[linear-gradient(180deg,rgba(42,33,28,.80),rgba(42,33,28,.45)_35%,transparent_70%)]',
    bottom: 'bg-[linear-gradient(0deg,rgba(42,33,28,.88),rgba(42,33,28,.62)_35%,rgba(42,33,28,.18)_65%,transparent_85%)]',
    full: 'bg-[linear-gradient(90deg,rgba(42,33,28,.78),rgba(42,33,28,.38)_55%,rgba(42,33,28,.12)_100%)]',
  }
  return <div className={`pointer-events-none absolute inset-0 ${variants[variant] ?? variants.full}`}><div className="absolute inset-0 bg-cocoa/28" /></div>
}
