import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { RoleDashboardPage } from "./RoleDashboardPage";

describe("RoleDashboardPage", () => {
  it.each([
    ["STUDENT", "Student dashboard", "Applications", "Maintain your logbook"],
    ["COMPANY", "Company dashboard", "Applicants", "Review applicants"],
    ["SUPERVISOR", "Supervisor dashboard", "Assigned students", "Review logbooks"],
    ["ADMIN", "University administrator dashboard", "Partner companies", "Manage student records"],
  ] as const)("renders the correct workspace for %s", (role, heading, metric, task) => {
    render(<RoleDashboardPage role={role} />);

    expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    expect(screen.getByText(metric)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: task })).toBeInTheDocument();
  });

  it("does not present placeholder metrics as real numbers", () => {
    render(<RoleDashboardPage role="STUDENT" />);

    const summary = screen.getByRole("region", { name: "Workspace summary" });
    expect(within(summary).getAllByText("—")).toHaveLength(4);
    expect(screen.getAllByText("Awaiting live data")).toHaveLength(4);
  });

  it("explains why activity and deadlines are empty before API integration", () => {
    render(<RoleDashboardPage role="SUPERVISOR" />);

    expect(screen.getByText(/student submissions and supervision activity will appear here when connected/i)).toBeInTheDocument();
    expect(screen.getByText(/logbook reviews and assessment deadlines will appear here when available/i)).toBeInTheDocument();
    expect(screen.getByRole("note")).toHaveTextContent(/authorization has been verified/i);
  });

  it("provides working in-page navigation for the dashboard sections", () => {
    render(<RoleDashboardPage role="ADMIN" />);

    expect(screen.getByRole("link", { name: /overview/i })).toHaveAttribute("href", "#overview");
    expect(screen.getByRole("link", { name: /work queue/i })).toHaveAttribute("href", "#work-queue");
    expect(screen.getByRole("link", { name: /recent activity/i })).toHaveAttribute("href", "#activity");
    expect(screen.getByRole("link", { name: /upcoming deadlines/i })).toHaveAttribute("href", "#deadlines");
  });
});
