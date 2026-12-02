import assert from "node:assert/strict";
import { INITIAL_TASKS } from "./tasksData.js";
import { buildDashboard } from "./dashboard.js";
import { mergePreferences, type PreferencesPatch } from "./preferences.js";
import { PROFILES } from "./profiles.js";

const focus = buildDashboard(INITIAL_TASKS, PROFILES.focus);
assert.equal(focus.total, 3);
assert.deepEqual(
  focus.groups["Усі завдання"].map((c) => c.id),
  [1, 2, 7],
);

const merged = mergePreferences(PROFILES.focus, {
  filters: { statuses: ["done"] },
});
assert.deepEqual(merged.filters.statuses, ["done"]);
assert.deepEqual(merged.filters.priorities, ["high"]);
assert.deepEqual(merged.sort, PROFILES.focus.sort);
assert.deepEqual(PROFILES.focus.filters.statuses, ["todo", "doing"]);

console.log("\nУсі перевірки пройдено.");

export const typeChecks = (): void => {
  // @ts-expect-error
  const badPatch: PreferencesPatch = { unknownField: true };
  // @ts-expect-error
  const badProfile = PROFILES["archive"];
  // @ts-expect-error
  PROFILES.focus.groupBy = "project";
};
