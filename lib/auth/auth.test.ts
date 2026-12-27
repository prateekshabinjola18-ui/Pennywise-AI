import { describe, expect, it } from "vitest";

import { safeNext } from "./redirects";
import { loginSchema, signupSchema } from "./schemas";

const valid = {
  email: "a@example.com",
  password: "long enough",
  confirmPassword: "long enough",
};

/** The names of the fields that were refused. */
function refused(changes: Partial<typeof valid>) {
  const result = signupSchema.safeParse({ ...valid, ...changes });
  return result.error?.issues.map((issue) => issue.path[0]) ?? [];
}

describe("signupSchema", () => {
  it("accepts a valid form and tidies the email", () => {
    const result = signupSchema.parse({ ...valid, email: "  A@Example.com " });
    expect(result.email).toBe("a@example.com");
  });

  it("refuses bad emails", () => {
    expect(refused({ email: "" })).toEqual(["email"]);
    expect(refused({ email: "not-an-email" })).toEqual(["email"]);
  });

  it("refuses passwords that are too short, too long or don't match", () => {
    expect(refused({ password: "1234567", confirmPassword: "1234567" })).toEqual(["password"]);
    const long = "é".repeat(37); // 74 bytes
    expect(refused({ password: long, confirmPassword: long })).toEqual(["password"]);
    expect(refused({ confirmPassword: "different" })).toEqual(["confirmPassword"]);
  });
});

describe("loginSchema", () => {
  it("needs a password but doesn't judge its length", () => {
    expect(loginSchema.safeParse({ email: valid.email, password: "x" }).success).toBe(true);
    expect(loginSchema.safeParse({ email: valid.email, password: "" }).success).toBe(false);
  });
});

describe("safeNext", () => {
  it("allows our own private pages", () => {
    expect(safeNext("/budgets")).toBe("/budgets");
  });

  it.each([
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "/dashboard@evil.example",
    "/dashboard/../../evil",
    "javascript:alert(1)",
    "/login",
    "",
    null,
    ["/budgets", "/dashboard"],
  ])("refuses %j", (next) => {
    expect(safeNext(next)).toBe("/dashboard");
  });
});
