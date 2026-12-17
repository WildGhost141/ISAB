import { useState } from "react";
import "../assets/css/pages/accsetup.css";

import testImg from "../assets/img/tigrdop.jpg";
import iconAdd from "../assets/img/icons/icon_add.svg";
import iconRemove from "../assets/img/icons/icon_remove.svg";
import { useEffect } from "react";
import { useRef } from "react";

// account setup page for students to put their data
export default function AccountSetup() {
  const [step, setStep] = useState(1);
  const [stepInput, setStepInput] = useState(undefined);

  const stepComponents = [
    {
      component: <Step1 stepInput={stepInput} setStepInput={setStepInput} />,
      onSubmit: () => {
        console.log(stepInput);
      },
    },
  ];

  return (
    <>
      <section className="page-container accsetup-parent">
        <div className="step-container">
          {stepComponents[step - 1].component}

          <div className="step-controls">
            <button onClick={() => setStep(step - 1)}>Previous</button>
            <div style={{ flexGrow: "1" }}></div>
            <p>Step {step}/5</p>
            <button
              onClick={() => {
                stepComponents[step - 1].onSubmit();
                if (step < stepComponents.length) setStep((s) => s + 1);
              }}
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function Step1({ stepInput, setStepInput }) {
  useEffect(() => {
    setStepInput({
      email: "",
      date_of_birth: undefined,
      address: "",
      description: "",
      picture: undefined,
      title: [],
      skill: [],
    });
  }, []);

  const [titleInput, setTitleInput] = useState("");
  const [skillInput, setSkillInput] = useState({ inputting: false, value: "" });
  const skillInputField = useRef(null);

  useEffect(() => {
    if (skillInput.inputting) skillInputField.current.focus();
  }, [skillInput]);

  return (
    <>
      {!stepInput ? (
        <span className="loader"></span>
      ) : (
        <>
          <h1>Tell us about yourself</h1>

          <p>Personal Details</p>
          <div className="personal-details-container">
            <div className="input">
              <input
                placeholder="Personal email address"
                value={stepInput.email}
                onChange={(e) =>
                  setStepInput((si) => ({
                    ...si,
                    email: e.target.value,
                  }))
                }
              />
              <input
                placeholder="Date of Birth"
                type="text"
                onFocus={(e) => {
                  e.target.type = "date";
                  e.target.showPicker();
                }}
                onClick={(e) => e.target.showPicker()}
                onBlur={(e) => {
                  if (!e.target.value) e.target.type = "text";
                }}
                value={stepInput.date_of_birth}
                onChange={(e) =>
                  setStepInput({ ...stepInput, date_of_birth: e.target.value })
                }
              />
              <textarea
                placeholder="Address"
                style={{ resize: "none", flexGrow: "1" }}
                value={stepInput.address}
                onChange={(e) =>
                  setStepInput({ ...stepInput, address: e.target.value })
                }
              />

              <p>Skillset</p>
              <textarea
                placeholder="Describe yourself"
                style={{ resize: "none", flexGrow: "1" }}
                value={stepInput.description}
                onChange={(e) =>
                  setStepInput({ ...stepInput, description: e.target.value })
                }
              />

              <div className="title-add">
                <input
                  placeholder="Input New Job Title"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <img
                    style={{ width: "100%", height: "auto", cursor: "pointer" }}
                    src={iconAdd}
                    onClick={() => {
                      if (!stepInput.title.includes(titleInput)) {
                        setStepInput((s) => ({
                          ...s,
                          title: [...s.title, titleInput],
                        }));

                        setTitleInput("");
                      }
                    }}
                  />
                </div>
              </div>
              {stepInput.title.map((t, i) => (
                <div className="title-add" key={i}>
                  <input placeholder="Job Title" value={t} readOnly />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <img
                      style={{
                        width: "100%",
                        height: "auto",
                        cursor: "pointer",
                      }}
                      src={iconRemove}
                      onClick={() =>
                        setStepInput((s) => ({
                          ...s,
                          title: s.title.filter((tt) => tt !== t),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}

              <div className="skills-container">
                {stepInput.skill.map((s, i) => (
                  <button
                    onClick={() =>
                      setStepInput((si) => ({
                        ...si,
                        skill: si.skill.filter((ss) => ss !== s),
                      }))
                    }
                    key={i}
                  >
                    {s}
                  </button>
                ))}
                {skillInput.inputting ? (
                  <button>
                    <input
                      ref={skillInputField}
                      className="nostyle"
                      placeholder="Type skill"
                      value={skillInput.value}
                      onChange={(e) =>
                        setSkillInput({ ...skillInput, value: e.target.value })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          setStepInput((si) => ({
                            ...si,
                            skill: [...si.skill, skillInput.value],
                          }));
                          setSkillInput({ inputting: false, value: "" });
                        }
                      }}
                    />
                  </button>
                ) : null}
                <button
                  className="add"
                  onClick={() =>
                    setSkillInput({ ...skillInput, inputting: true })
                  }
                >
                  + Add Skill
                </button>
              </div>
            </div>
            <div className="picture-change">
              <img src={testImg} />
              <p>Edit Picture</p>
            </div>
          </div>
        </>
      )}
    </>
  );
}
