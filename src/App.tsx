import { ArrowUpRight, Github, Linkedin, Mail, Code2, ExternalLink } from 'lucide-react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Section from './components/Section'
import Reveal from './components/Reveal'
import { links, projects, skills, certs, education, principles } from './data'

const chip = 'font-mono text-xs px-3 py-1.5 rounded-full border border-line bg-white/60 text-charcoal'

export default function App() {
  const profiles = [
    { name:'GitHub', note:'Source code for all projects', href:links.github, Icon:Github },
    { name:'LinkedIn', note:'Professional profile', href:links.linkedin, Icon:Linkedin },
    ...(links.leetcode ? [{ name:'LeetCode', note:'Problem-solving practice', href:links.leetcode, Icon:Code2 }] : []),
  ]
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:absolute focus:p-3 focus:bg-navy focus:text-ivory">Skip to content</a>
      <Nav />
      <main>
        <Hero />

        <Section id="about" index="01" title="Curious, logical, and driven to understand how applications work.">
          <div className="grid md:grid-cols-12 gap-10">
            <Reveal className="md:col-span-7 space-y-5 text-grey leading-relaxed">
              <p>I’m a self-motivated B.Sc. IT graduate with a strong interest in web development and technology. I approach problems logically and learn best through practical, hands-on building.</p>
              <p>My projects span React front ends, REST APIs in Node.js and Express, and both MongoDB and PostgreSQL, including authentication and role-based access control.</p>
              <p>I’m also exploring Generative and Agentic AI with Python, and I’m looking for an SDE-1 or backend-focused role where I can keep growing.</p>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-5 border-l border-champagne pl-8 space-y-6">
              {[['Foundations','C/C++, Python, JavaScript'],['Interests','Backend APIs, databases, applied AI'],['Direction','SDE-1 · Backend · Full-Stack · AI/Backend']].map(([k,v]) =>
                <div key={k}><p className="font-mono text-xs uppercase tracking-widest text-grey">{k}</p><p className="mt-1 text-navy font-serif text-lg">{v}</p></div>)}
            </Reveal>
          </div>
        </Section>

        <Section id="learning" index="02" title="Certifications and continuous learning.">
          <ol className="relative border-l border-champagne ml-2">
            {certs.map(([t,org,d],i) => (
              <Reveal key={t} delay={i*0.05}>
                <li className="pl-8 pb-10 relative">
                  <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-navy" aria-hidden />
                  <p className="font-mono text-xs uppercase tracking-widest text-grey">{org}</p>
                  <h3 className="mt-1 font-serif text-xl text-navy">{t}</h3>
                  <p className="mt-1 text-grey max-w-xl">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <p className="text-sm text-grey">Professional work experience will appear here as it is added.</p>
        </Section>

        <Section id="projects" index="03" title="Selected projects.">
          <div className="grid gap-10">
            {projects.map((p, i) => (
              <Reveal key={p.title}>
                <article className="grid md:grid-cols-12 gap-8 rounded-2xl border border-line bg-white/50 p-6 md:p-10 hover:border-champagne transition-colors">
                  <div className="md:col-span-5">
                    <p className="font-mono text-xs text-grey">0{i+1} · {p.kind}</p>
                    <h3 className="mt-2 font-serif text-3xl text-navy">{p.title}</h3>
                    <p className="mt-4 text-grey leading-relaxed">{p.problem}</p>
                    <div className="mt-6 flex flex-wrap gap-2">{p.stack.map(s => <span key={s} className={chip}>{s}</span>)}</div>
                    <div className="mt-6 flex gap-4 text-sm text-navy">
                      <a className="inline-flex items-center gap-1 underline underline-offset-4" href={p.repo} target="_blank" rel="noopener noreferrer"><Github size={15} aria-hidden /> Repository</a>
                      <a className="inline-flex items-center gap-1 underline underline-offset-4" href={p.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} aria-hidden /> Live demo</a>
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <p className="font-mono text-xs uppercase tracking-widest text-grey">Architecture</p>
                    <ol className="mt-3 flex flex-wrap items-center gap-2 text-sm text-navy" aria-label="Architecture flow">
                      {p.arch.map((a, k) => <li key={a} className="flex items-center gap-2"><span className="rounded-md bg-champagne/30 px-3 py-1.5">{a}</span>{k < p.arch.length-1 && <span aria-hidden className="text-grey">→</span>}</li>)}
                    </ol>
                    <p className="mt-8 font-mono text-xs uppercase tracking-widest text-grey">Implementation</p>
                    <ul className="mt-3 space-y-3 text-charcoal/90 leading-relaxed">
                      {p.points.map(x => <li key={x} className="flex gap-3"><span className="mt-2.5 h-px w-4 bg-champagne shrink-0" aria-hidden />{x}</li>)}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="skills" index="04" title="Technical skills.">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {skills.map(([cat, items], i) => (
              <Reveal key={cat} delay={i*0.04}>
                <h3 className="font-serif text-xl text-navy border-b border-line pb-3">{cat}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">{items.map(s => <li key={s} className={chip}>{s}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="philosophy" index="05" title="Engineering philosophy.">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {principles.map(([t,d]) => (
              <div key={t} className="bg-ivory p-8"><h3 className="font-serif text-xl text-navy">{t}</h3><p className="mt-2 text-grey">{d}</p></div>
            ))}
          </div>
        </Section>

        <Section id="education" index="06" title="Education.">
          <div className="divide-y divide-line border-y border-line">
            {education.map(([deg, school, yrs, loc]) => (
              <Reveal key={deg}>
                <div className="py-6 grid md:grid-cols-12 gap-2 md:gap-6">
                  <p className="md:col-span-3 font-mono text-sm text-grey">{yrs}</p>
                  <div className="md:col-span-9"><h3 className="font-serif text-xl text-navy">{deg}</h3><p className="text-grey">{school} · {loc}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="profiles" index="07" title="Coding profiles.">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {profiles.map(({ name, note, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-line p-6 hover:border-navy transition-colors">
                <Icon className="text-navy" aria-hidden /><p className="mt-6 font-serif text-xl text-navy flex items-center gap-1">{name} <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden /></p>
                <p className="text-sm text-grey">{note}</p>
              </a>
            ))}
          </div>
        </Section>

        <Section id="contact" index="08" title="Let’s talk about your next engineering hire.">
          <Reveal className="flex flex-wrap gap-3">
            <a href={links.email} className="inline-flex items-center gap-2 rounded-full bg-navy text-ivory px-7 py-3.5 hover:bg-charcoal transition-colors"><Mail size={16} aria-hidden /> Send an email</a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-navy text-navy px-7 py-3.5 hover:bg-navy hover:text-ivory transition-colors"><Linkedin size={16} aria-hidden /> Connect on LinkedIn</a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 hover:border-navy transition-colors"><Github size={16} aria-hidden /> GitHub</a>
          </Reveal>
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-grey">© {new Date().getFullYear()} · Built with React, TypeScript &amp; Tailwind CSS</footer>
    </>
  )
}
