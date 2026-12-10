import type { ReactNode } from 'react'
import Reveal from './Reveal'
export default function Section({ id, index, title, children }: { id: string; index: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-20 md:py-28 border-t border-line">
      <Reveal>
        <p className="font-mono text-xs tracking-widest text-grey uppercase">{index} — {id}</p>
        <h2 className="mt-3 font-serif text-3xl md:text-5xl text-navy max-w-2xl leading-tight">{title}</h2>
      </Reveal>
      <div className="mt-12 md:mt-16">{children}</div>
    </section>
  )
}
