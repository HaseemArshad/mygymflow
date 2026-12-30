import { expect, test } from "vitest";
import { validateSettings } from "../integration/profile-settings";
const ref = "a".repeat(20);
const project = { name: "mygymflow-dev", ref };
const input = {
  NEXT_PUBLIC_SUPABASE_URL: "https://" + ref + ".supabase.co",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_synthetic",
  MYGYMFLOW_TEST_PROJECT_REF: ref,
  MYGYMFLOW_TEST_USER_A_EMAIL: "a@example.invalid",
  MYGYMFLOW_TEST_USER_B_EMAIL: "b@example.invalid",
  MYGYMFLOW_TEST_USER_A_PASSWORD: "fictional-a",
  MYGYMFLOW_TEST_USER_B_PASSWORD: "fictional-b",
};
test("requires separate opt-in and matching development link", () => {
  expect(validateSettings(input, project, ref, project.name)).toEqual(input);
  expect(() => validateSettings(input, project, ref, undefined)).toThrow();
  expect(() =>
    validateSettings(input, { ...project, name: "other" }, ref, project.name),
  ).toThrow();
  expect(() =>
    validateSettings(input, project, "b".repeat(20), project.name),
  ).toThrow();
});
test.each([
  {
    MYGYMFLOW_TEST_PROJECT_REF: "b".repeat(20),
    NEXT_PUBLIC_SUPABASE_URL: "https://" + "b".repeat(20) + ".supabase.co",
  },
  { MYGYMFLOW_TEST_USER_B_EMAIL: "A@example.invalid" },
  { MYGYMFLOW_TEST_USER_B_PASSWORD: "fictional-a" },
  { MYGYMFLOW_ALLOW_REMOTE_TEST_WRITES: project.name },
  { SUPABASE_SERVICE_ROLE_KEY: "forbidden" },
  { MYGYMFLOW_TEST_USER_A_PASSWORD: "" },
])("rejects unsafe test configuration %#", (changes) => {
  expect(() =>
    validateSettings({ ...input, ...changes }, project, ref, project.name),
  ).toThrow();
});
