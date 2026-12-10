import { ArrowUpRight, Github, Linkedin, Download } from 'lucide-react'
import { links } from '../data'
import Reveal from './Reveal'
export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-12 pb-20 md:pt-20 md:pb-28 grid md:grid-cols-12 gap-12 items-center">
      <div className="md:col-span-7 order-2 md:order-1">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-grey uppercase">Full-Stack · Backend · AI</p>
          <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl text-navy leading-[1.08]">
            Building dependable backends and <em className="text-charcoal/80">clean interfaces.</em>
          </h1>
          <p className="mt-6 max-w-xl text-grey leading-relaxed">
            B.Sc. IT graduate with a logical approach to problem-solving and hands-on experience shipping
            full-stack applications with React, Node.js and SQL/NoSQL databases. Seeking SDE-1 and backend engineering roles.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-navy text-ivory px-6 py-3 text-sm hover:bg-charcoal transition-colors">View projects <ArrowUpRight size={16} aria-hidden /></a>
            <a href={links.resume} download="resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-navy text-navy px-6 py-3 text-sm hover:bg-navy hover:text-ivory transition-colors"><Download size={16} aria-hidden /> Download resume</a>
          </div>
          <div className="mt-8 flex gap-5 text-navy">
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="hover:text-grey"><Github /></a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="hover:text-grey"><Linkedin /></a>
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.15} className="md:col-span-5 order-1 md:order-2 relative max-w-sm mx-auto md:max-w-none w-full">
        <div className="absolute -right-4 -bottom-4 w-full h-full rounded-t-[999px] rounded-b-2xl border border-champagne" aria-hidden />
        <picture>
          <source srcSet="/portrait.webp" type="image/webp" />
          <img src="/portrait.jpg" alt="Professional portrait of the engineer" width={800} height={1000} fetchPriority="high"
            className="relative w-full aspect-[4/5] object-cover object-top rounded-t-[999px] rounded-b-2xl bg-champagne/30" />
        </picture>
      </Reveal>
    </section>
  )
}
