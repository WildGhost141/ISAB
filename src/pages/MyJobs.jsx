import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/pages/myjobs.css";

import { PopupContext } from "../providers/PopupProvider";
import ErrorPopup from "../popups/ErrorPopup";
import request from "../util/api";

const TABS = ["Applied", "Accepted"];

// 5000000 -> "IDR 5,000,000 / month"
const formatSalary = (salary) =>
  salary === null || salary === undefined
    ? "Salary not specified"
    : `IDR ${Number(salary).toLocaleString("en-US")} / month`;

// "dd/mm/yyyy at hh:mm"
function formatDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";

  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} at ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// jobs the logged in user has applied to
export default function MyJobs() {
  const { setPopup } = useContext(PopupContext);
  const navigate = useNavigate();

  const [tab, setTab] = useState("Applied");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // not logged in -> back to the landing page
  useEffect(() => {
    if (!window.localStorage.getItem("auth_token")) navigate("/");
  }, []);

  useEffect(() => {
    if (!window.localStorage.getItem("auth_token")) return;

    const load = async () => {
      const res = await request("GET", "/application");

      if (Array.isArray(res)) setApplications(res);
      else
        setPopup({
          title: "Couldn't load your jobs",
          elements: (
            <ErrorPopup
              params={{ msg: "Something went wrong while loading your jobs." }}
            />
          ),
          width: "fit-content",
          minWidth: "0px",
        });

      setLoading(false);
    };
    load();
  }, []);

  // "Applied" = still waiting for an answer, "Accepted" = the company accepted you
  const shown = applications.filter((a) =>
    tab === "Accepted" ? a.accepted : !a.accepted,
  );

  return (
    <section className="page-container myjobs-parent">
      <div className="myjobs-container">
        <h1>My Jobs</h1>

        <div className="myjobs-tabs">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              className={t === tab ? "active" : ""}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="myjobs-message">Loading...</p>
        ) : shown.length < 1 ? (
          <p className="myjobs-message">
            {tab === "Accepted"
              ? "None of your applications have been accepted yet."
              : "You haven't applied to any jobs yet."}
          </p>
        ) : (
          <div className="myjobs-list">
            {shown.map((a) => (
              <div className="myjobs-card" key={a.id_application}>
                <h2>{a.role}</h2>
                <p>{a.name}</p>
                <p>{formatSalary(a.salary)}</p>

                <button
                  type="button"
                  onClick={() => navigate(`/job/${a.id_job}`)}
                >
                  Visit job page
                </button>

                <p className="myjobs-date">
                  Applied on {formatDate(a.date_applied)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
