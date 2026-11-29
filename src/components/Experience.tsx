import { portfolioData } from '../data/portfolio';

export function Experience() {
  return (
    <section id="jejak" className="content-section" aria-labelledby="jejak-heading">
      <div className="container">
        <h2 id="jejak-heading" className="section-heading">
          Pendidikan &amp; jejak karya.
        </h2>

        <div className="trace-list">
          {portfolioData.experiences.map((item) => (
            <div key={`${item.role}-${item.period}`} className="trace-row">
              <div className="trace-period">{item.period}</div>
              <div>
                <h3 className="trace-role">{item.role}</h3>
                <p className="trace-org">{item.org}</p>
                <p className="trace-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
