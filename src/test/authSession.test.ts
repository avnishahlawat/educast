import { describe, it, expect, beforeEach } from "vitest";
import { mockDb } from "../lib/db/mockDb";

describe("Authentication and Login Gate", () => {
  beforeEach(() => {
    mockDb.logout();
  });

  it("starts unauthenticated before login", () => {
    expect(mockDb.isAuthenticated()).toBe(false);
  });

  it("authenticates a student via the student portal tab and sets session", () => {
    const res = mockDb.authenticate("2400320100289", "password123", "student");
    expect(res.success).toBe(true);
    expect(res.user?.roll_no).toBe("2400320100289");
    expect(res.user?.role).toBe("student");
    expect(mockDb.isAuthenticated()).toBe(true);
  });

  it("rejects faculty and admin credentials on the student portal tab without authenticating", () => {
    const adminAttempt = mockDb.authenticate("ADMIN001", "password123", "student");
    expect(adminAttempt.success).toBe(false);
    expect(mockDb.isAuthenticated()).toBe(false);

    const facultyAttempt = mockDb.authenticate("PROF101", "password123", "student");
    expect(facultyAttempt.success).toBe(false);
    expect(mockDb.isAuthenticated()).toBe(false);
  });

  it("rejects student credentials on the faculty portal tab without authenticating", () => {
    const studentAttempt = mockDb.authenticate("2400320100289", "password123", "faculty");
    expect(studentAttempt.success).toBe(false);
    expect(mockDb.isAuthenticated()).toBe(false);
  });

  it("authenticates admin and faculty via the faculty portal tab and clears session on logout", () => {
    const adminLogin = mockDb.authenticate("ADMIN001", "password123", "faculty");
    expect(adminLogin.success).toBe(true);
    expect(adminLogin.user?.role).toBe("admin");
    expect(mockDb.isAuthenticated()).toBe(true);

    mockDb.logout();
    expect(mockDb.isAuthenticated()).toBe(false);
  });
});
