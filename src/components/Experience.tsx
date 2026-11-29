import { m } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';

export function Experience() {
  const { motionLevel } = useMotionPrefs();
  const canReveal = motionLevel !== 'none';

  return (
    <m.section
      id="jejak"
      className="page-section"
      aria-labelledby="jejak-heading"
      initial={canReveal ? { opacity: 0, y: 12 } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: canReveal ? 0.4 : 0, ease: [0.2, 0, 0, 1] }}
    >
      <div className="container">
        <h2 id="jejak-heading" className="section-heading">
          Pendidikan &amp; jejak karya.
        </h2>

        <div className="trace-list">
          {portfolioData.experiences.map((item, idx) => (
            <m.div
              key={`${item.role}-${item.period}`}
              className="trace-row"
              initial={motionLevel === 'full' ? { opacity: 0, y: 12 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: motionLevel === 'full' ? 0.35 : 0,
                delay: motionLevel === 'full' ? idx * 0.04 : 0,
                ease: [0.2, 0, 0, 1],
              }}
            >
              <div className="trace-period">{item.period}</div>
              <div>
                <h3 className="trace-role">{item.role}</h3>
                <p className="trace-org">{item.org}</p>
                <p className="trace-desc">{item.description}</p>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </m.section>
  );
}
