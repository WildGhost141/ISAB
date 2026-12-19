import iconRemove from "../../assets/img/icons/icon_remove.svg";
import { CheckRow, YearInput } from "./shared";
import { EDUCATION_LEVELS, newEducation } from "./helpers";

// Education history. stepInput: { entries: [...] }
export default function Step2({ stepInput, setStepInput }) {
  const updateEntry = (id, patch) =>
    setStepInput((si) => ({
      ...si,
      entries: si.entries.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));

  return (
    <>
      <h1 className="step-heading">Education History</h1>
      <p className="step-intro">
        Share your formal education history. You can also include any courses
        and other certifications you may have taken.
      </p>

      <button
        type="button"
        className="add-entry"
        onClick={() =>
          setStepInput((si) => ({
            ...si,
            entries: [newEducation(), ...si.entries],
          }))
        }
      >
        + Add Entry
      </button>

      <div className="entry-list">
        {stepInput.entries.map((e) => (
          <div className="entry-card" key={e.id}>
            <button
              type="button"
              className="entry-remove"
              aria-label="Remove this entry"
              onClick={() =>
                setStepInput((si) => ({
                  ...si,
                  entries: si.entries.filter((x) => x.id !== e.id),
                }))
              }
            >
              <img src={iconRemove} alt="" />
            </button>

            <div className="entry-row">
              <input
                className="nostyle entry-field strong grow"
                placeholder="Institution name"
                aria-label="Institution name"
                value={e.institution}
                onChange={(ev) =>
                  updateEntry(e.id, { institution: ev.target.value })
                }
              />
              <span className="entry-text">(</span>
              <select
                className="nostyle entry-field strong"
                aria-label="Level of education"
                value={e.level}
                onChange={(ev) => updateEntry(e.id, { level: ev.target.value })}
              >
                <option value="" disabled>
                  Level
                </option>
                {EDUCATION_LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
              <span className="entry-text">)</span>
            </div>

            <div className="entry-row">
              <span className="entry-text">Attended from</span>
              <YearInput
                label="Start year"
                value={e.start}
                onChange={(v) => updateEntry(e.id, { start: v })}
              />
              {!e.current ? (
                <>
                  <span className="entry-text">until</span>
                  <YearInput
                    label="End year"
                    value={e.end}
                    onChange={(v) => updateEntry(e.id, { end: v })}
                  />
                </>
              ) : null}
            </div>

            <CheckRow
              checked={e.current}
              onChange={(v) => updateEntry(e.id, { current: v })}
              label="I am currently attending this institution"
            />
          </div>
        ))}
      </div>
    </>
  );
}
