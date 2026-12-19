import iconRemove from "../../assets/img/icons/icon_remove.svg";
import iconPin from "../../assets/img/icons/icon_pin.svg";
import { CheckRow, YearInput } from "./shared";
import { WORK_TYPES, newExperience } from "./helpers";

// Work experience. stepInput: { entries: [...] }
export default function Step3({ stepInput, setStepInput }) {
  const updateEntry = (id, patch) =>
    setStepInput((si) => ({
      ...si,
      entries: si.entries.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));

  const addSkill = (entry) => {
    const skill = entry.skillDraft.trim();
    if (skill && !entry.skills.includes(skill))
      updateEntry(entry.id, { skills: [...entry.skills, skill], skillDraft: "" });
    else updateEntry(entry.id, { skillDraft: "" });
  };

  return (
    <>
      <h1 className="step-heading">Work Experience</h1>
      <p className="step-intro">
        List all your previous work experience (if any). You can also include
        any freelance projects you may have taken.
      </p>

      <button
        type="button"
        className="add-entry"
        onClick={() =>
          setStepInput((si) => ({
            ...si,
            entries: [newExperience(), ...si.entries],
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
                placeholder="Company or project name"
                aria-label="Company or project name"
                value={e.institution}
                onChange={(ev) =>
                  updateEntry(e.id, { institution: ev.target.value })
                }
              />
              <span className="entry-text">(</span>
              <select
                className="nostyle entry-field strong"
                aria-label="Type of work"
                value={e.type}
                onChange={(ev) => updateEntry(e.id, { type: ev.target.value })}
              >
                <option value="" disabled>
                  Type
                </option>
                {WORK_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <span className="entry-text">)</span>
            </div>

            <div className="entry-row">
              <input
                className="nostyle entry-field grow"
                placeholder="Your role"
                aria-label="Your role"
                value={e.role}
                onChange={(ev) => updateEntry(e.id, { role: ev.target.value })}
              />
            </div>

            <div className="entry-row">
              <img className="entry-pin" src={iconPin} alt="" />
              <input
                className="nostyle entry-field grow"
                placeholder="Location"
                aria-label="Location"
                value={e.location}
                onChange={(ev) =>
                  updateEntry(e.id, { location: ev.target.value })
                }
              />
            </div>

            <div className="entry-row">
              <span className="entry-text">Worked from</span>
              <YearInput
                label="Start year"
                value={e.start}
                onChange={(v) => updateEntry(e.id, { start: v })}
              />
              {!e.current ? (
                <>
                  <span className="entry-text">to</span>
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
              label="I am currently working this role"
            />

            <textarea
              className="entry-desc"
              placeholder="Describe what you did"
              aria-label="Description"
              value={e.description}
              onChange={(ev) =>
                updateEntry(e.id, { description: ev.target.value })
              }
            />

            <div className="entry-skills">
              {e.skills.map((s) => (
                <button
                  type="button"
                  className="skill-chip"
                  key={s}
                  title="Click to remove"
                  onClick={() =>
                    updateEntry(e.id, {
                      skills: e.skills.filter((x) => x !== s),
                    })
                  }
                >
                  {s}
                </button>
              ))}
              <input
                className="nostyle entry-field skill-draft"
                placeholder="+ Add skill (press Enter)"
                aria-label="Add a skill"
                value={e.skillDraft}
                onChange={(ev) =>
                  updateEntry(e.id, { skillDraft: ev.target.value })
                }
                onKeyDown={(ev) => {
                  if (ev.key === "Enter") {
                    ev.preventDefault();
                    addSkill(e);
                  }
                }}
                onBlur={() => e.skillDraft.trim() && addSkill(e)}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
