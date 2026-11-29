import { portfolioData } from '../data/portfolio';
import { DrawnRule, SectionHeading } from './AnimatedMotionPrimitives';

export function Experience() {
  return (
    <section id="jejak" className="band-section" aria-labelledby="jejak-heading">
      <div className="container">
        <SectionHeading id="jejak-heading" text="Pendidikan dan jejak karya." />

        <div className="trace-list">
          {portfolioData.experiences.map((item) => (
            <div key={`${item.role}-${item.period}`}>
              <DrawnRule />
              <div className="trace-row">
                <div className="trace-period">{item.period}</div>
                <div>
                  <h3 className="trace-role">{item.role}</h3>
                  <p className="trace-org">{item.org}</p>
                  <p className="trace-desc">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
          <DrawnRule />
        </div>
      </div>
    </section>
  );
}
