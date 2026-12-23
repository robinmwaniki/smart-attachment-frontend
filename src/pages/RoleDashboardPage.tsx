import type { AppRole } from "../auth/types";
import "./RoleDashboardPage.css";

type WorkspaceMetric = {
  label: string;
  context: string;
};

type WorkspaceTask = {
  title: string;
  description: string;
};

type WorkspaceConfig = {
  name: string;
  description: string;
  metrics: WorkspaceMetric[];
  tasks: WorkspaceTask[];
  activityLabel: string;
  deadlineLabel: string;
};

const workspaceConfig: Record<AppRole, WorkspaceConfig> = {
  STUDENT: {
    name: "Student",
    description: "Keep your applications, placement and workplace learning records in one place.",
    metrics: [
      { label: "Applications", context: "Submitted opportunities" },
      { label: "Placement status", context: "Current attachment" },
      { label: "Logbook entries", context: "Learning reflections" },
      { label: "Attendance", context: "Recorded work days" },
    ],
    tasks: [
      { title: "Explore opportunities", description: "Review attachment and internship opportunities published by partner organizations." },
      { title: "Track applications", description: "Follow the review and decision status of your submitted applications." },
      { title: "Maintain your logbook", description: "Record workplace activities and learning outcomes for supervisor review." },
      { title: "Review feedback", description: "Keep up with comments and assessment feedback from your supervisors." },
    ],
    activityLabel: "Your recent activity will appear here when your workspace data is connected.",
    deadlineLabel: "Application and reporting deadlines will appear here when available.",
  },
  COMPANY: {
    name: "Company",
    description: "Coordinate opportunities, applicants and students placed within your organization.",
    metrics: [
      { label: "Opportunities", context: "Published openings" },
      { label: "Applicants", context: "Applications received" },
      { label: "Active placements", context: "Students hosted" },
      { label: "Evaluations", context: "Reviews to complete" },
    ],
    tasks: [
      { title: "Manage opportunities", description: "Prepare and maintain the attachment and internship openings offered by your organization." },
      { title: "Review applicants", description: "Assess student applications and record selection decisions." },
      { title: "Coordinate placements", description: "Keep placement details and workplace supervisor assignments up to date." },
      { title: "Complete evaluations", description: "Provide structured feedback on students' workplace performance." },
    ],
    activityLabel: "Applicant and placement activity will appear here when your workspace data is connected.",
    deadlineLabel: "Pending application decisions and evaluation dates will appear here when available.",
  },
  SUPERVISOR: {
    name: "Supervisor",
    description: "Follow assigned students, review workplace records and provide structured feedback.",
    metrics: [
      { label: "Assigned students", context: "Current supervision load" },
      { label: "Reports to review", context: "Submitted logbooks" },
      { label: "Attendance reviews", context: "Records awaiting review" },
      { label: "Evaluations", context: "Assessments to complete" },
    ],
    tasks: [
      { title: "Review assigned students", description: "See the students connected to your supervision responsibilities." },
      { title: "Review logbooks", description: "Read submitted weekly records and provide constructive comments." },
      { title: "Monitor attendance", description: "Review attendance records and follow up on missing information." },
      { title: "Submit evaluations", description: "Record progress and complete the required student assessments." },
    ],
    activityLabel: "Student submissions and supervision activity will appear here when connected.",
    deadlineLabel: "Logbook reviews and assessment deadlines will appear here when available.",
  },
  ADMIN: {
    name: "University administrator",
    description: "Oversee students, partner organizations, placements and programme reporting.",
    metrics: [
      { label: "Students", context: "Registered student records" },
      { label: "Partner companies", context: "Registered organizations" },
      { label: "Active placements", context: "Current attachment cycle" },
      { label: "Pending reviews", context: "Items requiring attention" },
    ],
    tasks: [
      { title: "Manage student records", description: "Coordinate student profiles and programme participation." },
      { title: "Manage partner organizations", description: "Maintain company records and placement relationships." },
      { title: "Oversee placements", description: "Monitor placement progress and supervisor assignments." },
      { title: "Review programme reports", description: "Use verified records to follow programme activity and outcomes." },
    ],
    activityLabel: "Verified platform activity will appear here when the reporting API is connected.",
    deadlineLabel: "Programme deadlines and pending reviews will appear here when available.",
  },
};

const navigation = [
  { href: "#overview", label: "Overview" },
  { href: "#work-queue", label: "Work queue" },
  { href: "#activity", label: "Recent activity" },
  { href: "#deadlines", label: "Upcoming deadlines" },
];

export function RoleDashboardPage({ role }: { role: AppRole }) {
  const config = workspaceConfig[role];

  return (
    <div className="workspace-layout">
      <aside className="workspace-sidebar" aria-label="Workspace navigation">
        <div className="workspace-brand">
          <span className="workspace-brand-mark" aria-hidden="true">SA</span>
          <span>Smart Attachment</span>
        </div>
        <p className="workspace-sidebar-label">{config.name} workspace</p>
        <nav className="workspace-nav" aria-label="Workspace sections">
          {navigation.map((item, index) => (
            <a
              className={index === 0 ? "workspace-nav-link is-active" : "workspace-nav-link"}
              href={item.href}
              aria-current={index === 0 ? "page" : undefined}
              key={item.href}
            >
              <span className="workspace-nav-index" aria-hidden="true">0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="workspace-sidebar-note">
          <span className="workspace-status-dot" aria-hidden="true" />
          <span>Workspace preview</span>
          <small>Live records connect in the next integration phase.</small>
        </div>
      </aside>

      <main className="workspace-main">
        <header className="workspace-heading" id="overview">
          <div>
            <p className="eyebrow">YOUR WORKSPACE / {role}</p>
            <h1>{config.name} dashboard</h1>
            <p className="workspace-description">{config.description}</p>
          </div>
          <span className="workspace-role-chip">{config.name} access</span>
        </header>

        <section className="workspace-metrics" aria-label="Workspace summary">
          {config.metrics.map((metric) => (
            <article className="workspace-metric-card" key={metric.label}>
              <span className="workspace-metric-label">{metric.label}</span>
              <strong aria-label={`${metric.label}: data not connected`}>—</strong>
              <span className="workspace-metric-context">{metric.context}</span>
              <span className="workspace-data-note">Awaiting live data</span>
            </article>
          ))}
        </section>

        <section className="workspace-section" id="work-queue" aria-labelledby="work-queue-title">
          <div className="workspace-section-heading">
            <div>
              <p className="eyebrow">YOUR WORKFLOW</p>
              <h2 id="work-queue-title">Work queue</h2>
            </div>
            <span className="workspace-section-meta">Role-specific modules</span>
          </div>
          <div className="workspace-task-grid">
            {config.tasks.map((task, index) => (
              <article className="workspace-task-card" key={task.title}>
                <span className="workspace-task-number">0{index + 1}</span>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                </div>
                <span className="workspace-task-status">API connection pending</span>
              </article>
            ))}
          </div>
        </section>

        <div className="workspace-lower-grid">
          <section className="workspace-section workspace-empty-panel" id="activity" aria-labelledby="activity-title">
            <div className="workspace-section-heading">
              <div>
                <p className="eyebrow">LATEST UPDATES</p>
                <h2 id="activity-title">Recent activity</h2>
              </div>
            </div>
            <div className="workspace-empty-state">
              <span className="workspace-empty-icon" aria-hidden="true">↗</span>
              <p>{config.activityLabel}</p>
            </div>
          </section>

          <section className="workspace-section workspace-empty-panel" id="deadlines" aria-labelledby="deadlines-title">
            <div className="workspace-section-heading">
              <div>
                <p className="eyebrow">STAY ON TRACK</p>
                <h2 id="deadlines-title">Upcoming deadlines</h2>
              </div>
            </div>
            <div className="workspace-empty-state">
              <span className="workspace-empty-icon" aria-hidden="true">◷</span>
              <p>{config.deadlineLabel}</p>
            </div>
          </section>
        </div>

        <p className="workspace-integration-note" role="note">
          This dashboard currently presents the role-specific workspace structure. Counts, records,
          notifications and actions will only appear after their backend endpoints are implemented
          and authorization has been verified.
        </p>
      </main>
    </div>
  );
}
