import { useContext } from "react";
import { PopupContext } from "../../providers/PopupProvider";
import SchedulePopup from "../../popups/SchedulePopup";

// Schedule. stepInput: { schedule: null | [{ day, time, status }] }
// null means the schedule hasn't been created yet
export default function Step4({ stepInput, setStepInput }) {
  const { setPopup } = useContext(PopupContext);
  const created = stepInput.schedule !== null;

  const openSchedule = () =>
    setPopup({
      hideHeader: true,
      width: "min(1000px, 90vw)",
      elements: (
        <SchedulePopup
          params={{
            title: "Your Schedule",
            subtitle:
              "You can define your weekly schedule, draw what times you're available and what times you're not.",
            startData: stepInput.schedule ?? [],
            editable: true,
            onSubmit: (schedule) => setStepInput({ schedule }),
          }}
        />
      ),
    });

  return (
    <>
      <h1 className="step-heading">Your Schedule</h1>
      <p className="step-intro">
        Let employers know when you're available by defining your weekly
        schedule.
      </p>

      <button type="button" onClick={openSchedule}>
        {created ? "Change schedule" : "Create your schedule"}
      </button>

      {created ? (
        <p className="schedule-summary">
          Schedule created ({stepInput.schedule.length} time slot
          {stepInput.schedule.length === 1 ? "" : "s"}).
        </p>
      ) : null}
    </>
  );
}
