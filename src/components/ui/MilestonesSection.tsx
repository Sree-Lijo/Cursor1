import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const milestones = [
  { year: '2009', title: 'The Beginning', body: 'Foundation laid with a bold vision and a small, passionate team.', icon: '🚀' },
  { year: '2012', title: 'Growing Together', body: 'Expanded reach and deepened relationships across new markets.', icon: '👥' },
  { year: '2016', title: 'Industry Recognition', body: 'Award-winning delivery and standards that set the pace.', icon: '🏆' },
  { year: '2020', title: 'Global Footprint', body: 'Scaled operations with resilience and a human-first approach.', icon: '🌐' },
  { year: '2024', title: 'Future Rising', body: 'Innovation, community, and the next chapter of excellence.', icon: '✦' },
]

export function MilestonesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const nodesRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const cards = cardsRef.current
    const line = lineRef.current
    const nodes = nodesRef.current
    if (!section || !cards || !line || !nodes) return

    const cardEls = Array.from(cards.querySelectorAll<HTMLElement>('.card'))
    const nodeEls = Array.from(nodes.querySelectorAll<HTMLElement>('.node'))

    const ctx = gsap.context(() => {
      gsap.from(cardEls, {
        y: 48,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cards,
          start: 'top 82%',
        },
      })

      gsap.fromTo(
        line,
        { width: '0%' },
        {
          width: '100%',
          duration: 1.4,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: line,
            start: 'top 88%',
          },
        },
      )

      nodeEls.forEach((node, i) => {
        gsap.fromTo(
          node,
          { scale: 0.6, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            delay: i * 0.08,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: nodes,
              start: 'top 90%',
            },
          },
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section className="milestones" id="milestones" ref={sectionRef}>
      <div className="milestones-inner">
        <p className="section-kicker">Our Journey</p>
        <h2 className="section-title">A Journey of Milestones</h2>
        <div className="cards" ref={cardsRef}>
          {milestones.map((m) => (
            <article key={m.year} className="card">
              <div className="card-icon" aria-hidden>
                {m.icon}
              </div>
              <div className="card-year">{m.year}</div>
              <h3>{m.title}</h3>
              <p>{m.body}</p>
            </article>
          ))}
        </div>
        <div className="timeline">
          <div className="timeline-fill" ref={lineRef} />
        </div>
        <div className="timeline-nodes" ref={nodesRef}>
          {milestones.map((m) => (
            <div key={m.year} className="node" />
          ))}
        </div>
      </div>
    </section>
  )
}
