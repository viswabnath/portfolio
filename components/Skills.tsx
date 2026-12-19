'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skillGroups } from '@/data/skills'
import { certs } from '@/data/certs'

export default function Skills() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.fromTo('.skill-group',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: .8, ease: 'power3.out', stagger: .08,
          scrollTrigger: { trigger: '.skill-groups', start: 'top 85%', toggleActions: 'play none none none' } }
      )
      gsap.fromTo('.skills-cloud',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: .9, ease: 'power3.out',
          scrollTrigger: { trigger: '.skills-cloud', start: 'top 85%', toggleActions: 'play none none none' } }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="sec-label">The Arsenal</div>
        <h2 className="sec-h2 reveal-h">Built to engineer<br /><em>anything.</em></h2>
        <div className="skills-layout">
          <div className="skill-groups">
            {skillGroups.map((g) => (
              <div key={g.title} className="skill-group">
                <h3 className="skill-group-title">{g.title}</h3>
                <div className="cloud-grid">
                  {g.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="skills-cloud">
            <div className="sec-label" style={{ marginTop: 0, marginBottom: '1rem' }}>Certifications</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.7rem' }}>
              {certs.map((cert, i) => (
                <div key={i} className="cert-card">
                  <div className="cert-icon"><i className="fas fa-certificate"></i></div>
                  <div>
                    <div className="cert-title">{cert.title}</div>
                    <div className="cert-meta">{cert.issuer} · {cert.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
