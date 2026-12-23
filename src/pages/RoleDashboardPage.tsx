import { useState } from "react";
import { Link } from "react-router-dom";
import type { AppRole } from "../auth/types";
import { useAuth } from "../auth/useAuth";
import "./RoleDashboardPage.css";

type DashboardConfig = {
  title: string;
  subtitle: string;
  metrics: [string, string, string];
  departments: string[];
  tableTitle: string;
  tableColumns: string[];
};

const dashboardConfig: Record<AppRole, DashboardConfig> = {
  ADMIN: {
    title: "Placement Overview",
    subtitle: "Monitor attachment activity across students, companies and departments.",
    metrics: ["Placed Students", "Total Company Visits", "Applications per Company"],
    departments: ["Applications to interview ratio", "Application rate"],
    tableTitle: "API Analytics",
    tableColumns: ["User ID & Email", "Action", "Duration (ms)", "Description", "Date & Time"],
  },
  STUDENT: {
    title: "My Placement Overview",
    subtitle: "Track your applications, placement progress and workplace learning.",
    metrics: ["Applications Submitted", "Placement Status", "Logbook Entries"],
    departments: ["Application progress", "Logbook completion"],
    tableTitle: "My Recent Activity",
    tableColumns: ["Activity", "Status", "Details", "Updated"],
  },
  COMPANY: {
    title: "Company Placement Overview",
    subtitle: "Manage opportunities, applications and students hosted by your organization.",
    metrics: ["Open Opportunities", "Applications Received", "Active Placements"],
    departments: ["Application review progress", "Placement progress"],
    tableTitle: "Company Activity",
    tableColumns: ["Applicant", "Action", "Status", "Opportunity", "Updated"],
  },
  SUPERVISOR: {
    title: "Supervision Overview",
    subtitle: "Review assigned students, logbooks, attendance and workplace evaluations.",
    metrics: ["Assigned Students", "Reports to Review", "Evaluations Pending"],
    departments: ["Logbook review progress", "Evaluation completion"],
    tableTitle: "Supervision Activity",
    tableColumns: ["Student", "Submission", "Status", "Review", "Updated"],
  },
};

const navigation = [
  { label: "Analytics", icon: "▥", href: "#overview" },
  { label: "Student Search", icon: "⌕", href: "#records" },
  { label: "Schedules", icon: "▦", href: "#schedules" },
  { label: "Companies", icon: "▤", href: "#companies" },
  { label: "Groups", icon: "◉", href: "#groups" },
  { label: "Settings", icon: "⚙", href: "#settings" },
];
const supportNavigation = [
  { label: "Support", icon: "◌", href: "#support" },
  { label: "Feedback", icon: "✉", href: "#feedback" },
];

export function RoleDashboardPage({ role }: { role: AppRole }) {
  const [range, setRange] = useState("Last month");
  const [search, setSearch] = useState("");
  const auth = useAuth();
  const config = dashboardConfig[role];
  const displayName = auth.username || (role === "ADMIN" ? "University Admin" : config.title.split(" ")[0]);

  return (
    <div className="analytics-dashboard">
      <aside className="analytics-sidebar" aria-label="Dashboard navigation">
        <Link to="/" className="analytics-brand" aria-label="Smart Attachment home">
          <span className="analytics-brand-symbol">◉</span><strong>SMART ATTACHMENT</strong>
        </Link>
        <p className="analytics-nav-label">Platform</p>
        <nav className="analytics-nav" aria-label="Platform">
          {navigation.map((item, index) => (
            <a key={item.label} href={item.href} className={index === 0 ? "analytics-nav-link active" : "analytics-nav-link"}>
              <span aria-hidden="true">{item.icon}</span>{item.label}
            </a>
          ))}
        </nav>
        <p className="analytics-nav-label analytics-help-label">Help</p>
        <nav className="analytics-nav" aria-label="Help">
          {supportNavigation.map((item) => <a key={item.label} href={item.href} className="analytics-nav-link"><span aria-hidden="true">{item.icon}</span>{item.label}</a>)}
        </nav>
        <button className="analytics-logout" onClick={() => void auth.logout()}><span aria-hidden="true">↪</span> Logout</button>
      </aside>

      <div className="analytics-main">
        <header className="analytics-topbar">
          <label className="analytics-search">
            <span aria-hidden="true">⌕</span>
            <input aria-label="Search dashboard" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Type to search across dashboard" />
          </label>
          <div className="analytics-user-tools">
            <button className="analytics-notification" aria-label="Notifications" title="Notifications">♧<i /></button>
            <span className="analytics-avatar">{displayName.slice(0, 1).toUpperCase()}</span>
            <span className="analytics-profile"><strong>{displayName}</strong><small>{role.toLowerCase().replace("_", " ")}</small></span>
            <button className="analytics-profile-menu" aria-label="Profile menu">⌄</button>
          </div>
        </header>

        <div className="analytics-content">
          <div className="analytics-breadcrumb">Dashboard <span>/</span> {role === "ADMIN" ? "Analytics" : config.title}</div>
          <section className="placement-overview" id="overview">
            <div className="placement-overview-heading">
              <div><p className="analytics-eyebrow">PLACEMENT MANAGEMENT</p><h1>{config.title}</h1><p>{config.subtitle}</p></div>
              <div className="analytics-range" aria-label="Date range">
                {["Last month", "Last 7 days", "Last 6 months", "Last year", "All time"].map((item) => <button key={item} className={range === item ? "selected" : ""} onClick={() => setRange(item)}>{item}</button>)}
              </div>
            </div>
            <div className="placement-metrics">
              {config.metrics.map((metric) => <article className="placement-metric" key={metric}><span>{metric}</span><strong>—</strong><small>Live data not connected</small></article>)}
            </div>
          </section>

          <div className="analytics-insights">
            <section className="analytics-panel department-panel" aria-labelledby="department-title">
              <div className="analytics-panel-heading"><div><p className="analytics-eyebrow">PERFORMANCE</p><h2 id="department-title">Department Analytics</h2></div><button className="panel-menu" aria-label="Department analytics options">•••</button></div>
              {config.departments.map((item) => <div className="analytics-progress" key={item}><div><span>{item}</span><strong>—</strong></div><div className="analytics-progress-track"><span /></div></div>)}
              <p className="analytics-empty-note">Department metrics will appear when verified records are available.</p>
            </section>

            <section className="analytics-panel student-panel" aria-labelledby="students-title">
              <div className="analytics-panel-heading"><div><p className="analytics-eyebrow">STUDENT DISTRIBUTION</p><h2 id="students-title">{role === "ADMIN" ? "Total Students" : "Workspace Summary"}</h2></div><button className="panel-menu" aria-label="Student analytics options">•••</button></div>
              <div className="student-chart-layout">
                <div className="student-donut" role="img" aria-label="No student distribution data available"><div><strong>—</strong><span>Students</span></div></div>
                <div className="student-legend"><strong>Distribution</strong><span><i /> Programme data unavailable</span><span><i /> Department data unavailable</span><span><i /> Placement data unavailable</span></div>
              </div>
              <p className="analytics-empty-note">The chart will populate from verified student records.</p>
            </section>
          </div>

          <section className="analytics-panel api-panel" id="records" aria-labelledby="api-title">
            <div className="analytics-panel-heading api-heading">
              <div><p className="analytics-eyebrow">SYSTEM ACTIVITY</p><h2 id="api-title">{config.tableTitle}</h2><p className="analytics-panel-subtitle">Recent activity and records from your workspace</p></div>
              <a href="#records" className="analytics-view-all">View all <span aria-hidden="true">›</span></a>
            </div>
            <div className="analytics-table-tools"><span>Recent Activities</span><label>Filter by <select aria-label="Filter activity"><option>All actions</option><option>Create</option><option>Update</option></select></label><label>Date <select aria-label="Filter by date"><option>Any time</option><option>Today</option><option>This week</option></select></label></div>
            <div className="analytics-table-wrap"><table className="analytics-table"><thead><tr>{config.tableColumns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody><tr><td colSpan={config.tableColumns.length}><div className="analytics-table-empty"><span aria-hidden="true">▤</span><strong>No activity to display yet</strong><p>Records will appear here when the connected services return verified data.</p></div></td></tr></tbody></table></div>
          </section>
          <p className="analytics-footnote">Dashboard data is shown only when supplied by authenticated platform services. No sample statistics or user records are displayed.</p>
        </div>
      </div>
    </div>
  );
}
