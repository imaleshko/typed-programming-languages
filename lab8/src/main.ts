import { INITIAL_TASKS } from "./tasksData.js";
import { buildDashboard, printDashboard } from "./dashboard.js";
import { getProfile } from "./profiles.js";
import { mergePreferences, type PreferencesPatch } from "./preferences.js";

const requestedProfile = process.argv[2] ?? "focus";
const profileResult = getProfile(requestedProfile);

if (!profileResult.ok) {
  console.log(profileResult.error);
  process.exitCode = 1;
} else {
  const { name, preferences } = profileResult;

  console.log(`Профіль: ${name}`);
  const baseResult = buildDashboard(INITIAL_TASKS, preferences);
  printDashboard(baseResult, preferences.visible);
  console.log(`\nКількість завдань після фільтрації: ${baseResult.total}`);

  const demoPatch: PreferencesPatch = {
    filters: {
      priorities: ["normal", "high"],
    },
    groupBy: "project",
  };

  const patchedPreferences = mergePreferences(preferences, demoPatch);

  console.log(`\nПрофіль "${name}" після патчу`);
  const patchedResult = buildDashboard(INITIAL_TASKS, patchedPreferences);
  printDashboard(patchedResult, patchedPreferences.visible);
  console.log(`\nКількість завдань після фільтрації: ${patchedResult.total}`);

  console.log(`\nПовторний запуск базового профілю: ${name}`);
  const repeatResult = buildDashboard(INITIAL_TASKS, preferences);
  printDashboard(repeatResult, preferences.visible);
  console.log(`\nКількість завдань після фільтрації: ${repeatResult.total}`);
}
