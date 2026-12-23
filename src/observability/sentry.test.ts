import { describe, expect, it } from "vitest";
import { redactSensitiveFields } from "./sentry";

describe("redactSensitiveFields", () => {
  it("removes sensitive values based on their field names", () => {
    const result = redactSensitiveFields({
      email: "student@example.com",
      authorization: "Bearer secret-token",
      profile: { firstName: "Student", course: "Computer Science" },
    });

    expect(result).toEqual({
      email: "[Filtered]",
      authorization: "[Filtered]",
      profile: { firstName: "[Filtered]", course: "Computer Science" },
    });
  });

  it("redacts bearer tokens, JWTs and email addresses embedded in text", () => {
    const result = redactSensitiveFields({
      message: "Bearer abc.def and eyJhbGciOiJIUzI1NiJ9.abcdefgh.abcdefgh user@example.com",
    });

    expect(result.message).not.toContain("abc.def");
    expect(result.message).not.toContain("eyJhbGci");
    expect(result.message).not.toContain("user@example.com");
  });

  it("preserves non-sensitive diagnostic values", () => {
    expect(redactSensitiveFields({ status: 500, route: "/api/applications", retry: false })).toEqual({
      status: 500,
      route: "/api/applications",
      retry: false,
    });
  });
});
