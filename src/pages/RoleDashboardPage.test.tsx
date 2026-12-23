import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";
import type { AuthContextValue } from "../auth/types";
import { RoleDashboardPage } from "./RoleDashboardPage";

const authValue: AuthContextValue = {
  isAuthenticated: true,
  isLoading: false,
  authEnabled: false,
  roles: ["ADMIN"],
  username: "test-admin",
  login: async () => undefined,
  logout: async () => undefined,
  getToken: async () => undefined,
};

function renderDashboard(role: "STUDENT" | "COMPANY" | "SUPERVISOR" | "ADMIN") {
  return render(
    <AuthContext.Provider value={authValue}>
      <MemoryRouter><RoleDashboardPage role={role} /></MemoryRouter>
    </AuthContext.Provider>,
  );
}

describe("RoleDashboardPage", () => {
  it.each([
    ["STUDENT", "My Placement Overview", "Applications Submitted", "My Recent Activity"],
    ["COMPANY", "Company Placement Overview", "Open Opportunities", "Company Activity"],
    ["SUPERVISOR", "Supervision Overview", "Assigned Students", "Supervision Activity"],
    ["ADMIN", "Placement Overview", "Placed Students", "API Analytics"],
  ] as const)("renders the reference dashboard for %s", (role, heading, metric, tableTitle) => {
    renderDashboard(role);
    expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    expect(screen.getByText(metric)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: tableTitle })).toBeInTheDocument();
  });

  it("does not present placeholder metrics or analytics as real values", () => {
    renderDashboard("ADMIN");
    expect(screen.getAllByText("—").length).toBeGreaterThanOrEqual(5);
    expect(screen.getAllByText("Live data not connected")).toHaveLength(3);
    expect(screen.getByRole("img", { name: /no student distribution data available/i })).toBeInTheDocument();
    expect(screen.getByText(/no activity to display yet/i)).toBeInTheDocument();
  });

  it("supports the dashboard date-range selection and search input", () => {
    renderDashboard("ADMIN");
    fireEvent.click(screen.getByRole("button", { name: "Last 7 days" }));
    expect(screen.getByRole("button", { name: "Last 7 days" })).toHaveClass("selected");
    fireEvent.change(screen.getByRole("textbox", { name: "Search dashboard" }), { target: { value: "student" } });
    expect(screen.getByRole("textbox", { name: "Search dashboard" })).toHaveValue("student");
  });

  it("renders the correct role-specific navigation and preserves the logout action", () => {
    renderDashboard("SUPERVISOR");
    expect(screen.getByRole("complementary", { name: "Dashboard navigation" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /analytics/i })).toHaveAttribute("href", "#overview");
    expect(screen.getByRole("button", { name: /logout/i })).toBeInTheDocument();
  });
});
