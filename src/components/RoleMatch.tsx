import { portfolioData, RoleId } from '../data/portfolio';

interface RoleMatchProps {
  selectedRole: RoleId;
  onChangeRole: (role: RoleId) => void;
  onUseTemplate: (template: string) => void;
}

export function RoleMatch({ selectedRole, onChangeRole, onUseTemplate }: RoleMatchProps) {
  const current =
    portfolioData.roleOptions.find((opt) => opt.id === selectedRole) ??
    portfolioData.roleOptions[0];

  return (
    <section
      id="cocokkan"
      className="signal-section"
      data-nsd-interaction="role-match"
      aria-labelledby="cocokkan-heading"
    >
      <div className="container">
        <div className="signal-header">
          <h2 id="cocokkan-heading" className="signal-title">
            Cocokkan dengan kebutuhan Anda.
          </h2>
          <p className="signal-lead">
            Pilih peran atau kebutuhan di bawah untuk melihat bukti proyek yang paling relevan.
          </p>
        </div>

        <fieldset className="role-radio-group">
          <legend className="sr-only">Pilih kebutuhan peran</legend>
          {portfolioData.roleOptions.map((option) => (
            <div key={option.id} className="role-option">
              <input
                type="radio"
                id={`role-${option.id}`}
                name="role-match"
                value={option.id}
                checked={selectedRole === option.id}
                onChange={() => onChangeRole(option.id)}
              />
              <label htmlFor={`role-${option.id}`}>{option.label}</label>
            </div>
          ))}
        </fieldset>

        <div aria-live="polite">
          <div className="match-map">
            <div>
              <h3 className="match-col-heading">Yang Anda butuhkan</h3>
              <ul className="match-list">
                {current.needs.map((need) => (
                  <li key={need} className="match-item">
                    {need}
                  </li>
                ))}
              </ul>
            </div>

            <div className="match-connectors" aria-hidden="true">
              <svg
                key={current.id}
                className="match-svg"
                viewBox="0 0 120 180"
                preserveAspectRatio="none"
              >
                <title>Garis penghubung kebutuhan ke bukti proyek</title>
                <path className="match-line" d="M 0 30 C 50 30, 70 45, 120 45" />
                <path className="match-line" d="M 0 90 C 50 90, 70 90, 120 90" />
                <path className="match-line" d="M 0 150 C 50 150, 70 135, 120 135" />
              </svg>
            </div>

            <div>
              <h3 className="match-col-heading">Bukti di proyek</h3>
              <ul className="match-list">
                {current.proofSummary.map((proof) => (
                  <li key={proof} className="match-item">
                    {proof}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="match-footer">
            <p className="match-stack-sentence">{current.stackSentence}</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onUseTemplate(current.messageTemplate)}
            >
              Tulis pesan untuk peran ini
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
