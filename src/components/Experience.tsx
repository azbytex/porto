import { m } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { DrawnRule, SectionHeading } from './AnimatedMotionPrimitives';

export function Experience() {
  return (
    <section id="jejak" className="band-section" aria-labelledby="jejak-heading">
      <div className="container">
        <SectionHeading id="jejak-heading" text="Pendidikan dan jejak karya." />

        <div className="trace-list">
          {portfolioData.experiences.map((item, idx) => (
            <div key={`${item.role}-${item.period}`}>
              <DrawnRule />
              <m.div
                className="trace-row"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="trace-period">{item.period}</div>
                <div>
                  <h3 className="trace-role">{item.role}</h3>
                  <p className="trace-org">{item.org}</p>
                  <p className="trace-desc">{item.description}</p>
                </div>
              </m.div>
            </div>
          ))}
          <DrawnRule />
        </div>
      </div>
    </section>
  );
}
