import { useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';

export function Experience() {
  const { motionLevel } = useMotionPrefs();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const periodY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <section id="jejak" ref={sectionRef} className="trace-section" aria-labelledby="jejak-heading">
      <div className="container">
        <h2 id="jejak-heading" className="section-heading">
          Pendidikan &amp; jejak karya.
        </h2>

        <div className="trace-wrap">
          <div className="trace-line-bg" aria-hidden="true" />
          <m.div
            className="trace-line-fill"
            aria-hidden="true"
            style={
              motionLevel === 'none'
                ? { scaleY: 1 }
                : { scaleY: lineScaleY }
            }
          />

          {portfolioData.experiences.map((item, idx) => (
            <m.div
              key={`${item.role}-${item.period}`}
              className="trace-row"
              initial={motionLevel === 'none' ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: motionLevel === 'none' ? 0 : 0.28,
                delay: motionLevel === 'full' ? idx * 0.06 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <m.div
                className={`trace-period ${item.active ? 'is-active' : ''}`}
                style={motionLevel === 'full' ? { y: periodY } : undefined}
              >
                {item.period}
              </m.div>
              <div>
                <h3 className="trace-role">{item.role}</h3>
                <p className="trace-org">{item.org}</p>
                <p className="trace-desc">{item.description}</p>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
