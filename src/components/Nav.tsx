import { useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { links, nav } from '../data'
export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-ivory/85 backdrop-blur border-b border-line">
      <nav aria-label="Primary" className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-serif text-xl text-navy" aria-label="Back to top">Portfolio<span className="text-champagne">.</span></a>
        <ul className="hidden lg:flex gap-8 text-sm text-grey">
          {nav.map(n => <li key={n}><a className="hover:text-navy transition-colors" href={`#${n.toLowerCase()}`}>{n}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <a href={links.resume} download="resume.pdf" className="inline-flex items-center gap-2 rounded-full bg-navy text-ivory px-4 py-2 text-sm hover:bg-charcoal transition-colors">
            <Download size={14} aria-hidden /> Resume
          </a>
          <button className="lg:hidden p-2" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {open && <ul className="lg:hidden px-6 pb-4 grid gap-3 text-sm bg-ivory border-t border-line pt-4">
        {nav.map(n => <li key={n}><a onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>}
    </header>
  )
}
