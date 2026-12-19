import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/pages/employer.css";

import { PopupContext } from "../providers/PopupProvider";
import ErrorPopup from "../popups/ErrorPopup";
import request from "../util/api";
import CompanyDetails from "./employer/CompanyDetails";
import JobPostings from "./employer/JobPostings";
import Applicants from "./employer/Applicants";
import {
  applicationKey,
  emptyStatuses,
  loadStatuses,
  saveStatuses,
} from "./employer/helpers";

const icon = (path) =>
  function Icon() {
    return (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
    );
  };
const CompanyIcon = icon(
  "M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z",
);
const JobsIcon = icon(
  "M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z",
);
const ApplicantsIcon = icon(
  "M19 5v14H5V5h14m1.1-2H3.9c-.5 0-.9.4-.9.9v16.2c0 .4.4.9.9.9h16.2c.4 0 .9-.5.9-.9V3.9c0-.5-.5-.9-.9-.9zM11 7h6v2h-6V7zm0 4h6v2h-6v-2zm0 4h6v2h-6v-2zM7 7h2v2H7V7zm0 4h2v2H7v-2zm0 4h2v2H7v-2z",
);

const TABS = [
  { id: "company", label: "Company Details", Icon: CompanyIcon },
  { id: "jobs", label: "Job Postings", Icon: JobsIcon },
  { id: "applicants", label: "Applicants", Icon: ApplicantsIcon },
];

// "For Employers" dashboard
export default function Employer() {
  const { setPopup } = useContext(PopupContext);
  const navigate = useNavigate();

  const [tab, setTab] = useState("company");
  const [company, setCompany] = useState(undefined); // undefined = loading, null = no company yet
  const [loadError, setLoadError] = useState(false);
  const [applications, setApplications] = useState([]);
  const [statuses, setStatuses] = useState(emptyStatuses);
  const [jobFilter, setJobFilter] = useState("all");

  // not logged in -> back to the landing page
  useEffect(() => {
    if (!window.localStorage.getItem("auth_token")) navigate("/");
  }, []);

  const loadApplications = async () => {
    const res = await request("GET", "/company/application");
    if (Array.isArray(res)) setApplications(res);
    else
      setPopup({
        title: "Couldn't load applicants",
        elements: (
          <ErrorPopup
            params={{
              msg: "Something went wrong while loading your applicants.",
            }}
          />
        ),
        width: "fit-content",
        minWidth: "0px",
      });
  };

  const loadCompany = async () => {
    const res = await request("GET", "/company");

    if (res?.error) return setLoadError(true);
    if (res?.id_company) {
      setCompany(res);
      setStatuses(loadStatuses(res.id_company));
      await loadApplications();
    } else setCompany(null);
  };

  useEffect(() => {
    const load = async () => {
      await loadCompany();
    };
    if (window.localStorage.getItem("auth_token")) load();
  }, []);

  const updateStatuses = (update) => {
    const next = update(statuses);
    setStatuses(next);
    saveStatuses(company?.id_company, next);
  };

  const unread = applications.filter(
    (a) =>
      !statuses.read[applicationKey(a)] &&
      !statuses.rejected[applicationKey(a)],
  ).length;

  let content;
  if (loadError)
    content = (
      <>
        <p className="employer-note">Couldn't load your company.</p>
        <button
          type="button"
          onClick={() => {
            setLoadError(false);
            loadCompany();
          }}
        >
          Try again
        </button>
      </>
    );
  else if (company === undefined)
    content = <p className="employer-note">Loading...</p>;
  else if (tab === "company")
    content = <CompanyDetails company={company} onSaved={loadCompany} />;
  else if (!company)
    content = (
      <>
        <p className="employer-note">Add your company details first.</p>
        <button type="button" onClick={() => setTab("company")}>
          Go to Company Details
        </button>
      </>
    );
  else if (tab === "jobs")
    content = (
      <JobPostings
        company={company}
        applications={applications}
        onViewApplicants={(id_job) => {
          setJobFilter(String(id_job));
          setTab("applicants");
        }}
      />
    );
  else
    content = (
      <Applicants
        applications={applications}
        statuses={statuses}
        updateStatuses={updateStatuses}
        jobFilter={jobFilter}
        setJobFilter={setJobFilter}
        onAccepted={loadApplications}
      />
    );

  return (
    <section className="page-container employer-parent">
      <div className="employer-layout">
        <aside className="employer-sidebar">
          <div className="employer-sidebar-title">Employer Dashboard</div>

          <nav>
            {TABS.map(({ id, label, Icon }) => (
              <button
                type="button"
                key={id}
                className={id === tab ? "active" : ""}
                onClick={() => setTab(id)}
              >
                <Icon />
                <span>{label}</span>
                {id === "applicants" && unread > 0 ? (
                  <span className="badge">{unread}</span>
                ) : null}
              </button>
            ))}
          </nav>
        </aside>

        <div className="employer-content">{content}</div>
      </div>
    </section>
  );
}
