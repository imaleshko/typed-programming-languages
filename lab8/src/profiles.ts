import type { DashboardPreferences } from "./preferences.js";
import type { DeepReadonly } from "./mappedTypes.js";

type ProfileName = "focus" | "projects" | "completed";
type ProfileResult =
  | {
      ok: true;
      name: ProfileName;
      preferences: DeepReadonly<DashboardPreferences>;
    }
  | {
      ok: false;
      error: string;
    };

export const PROFILES: Readonly<
  Record<ProfileName, DeepReadonly<DashboardPreferences>>
> = {
  focus: {
    filters: {
      statuses: ["todo", "doing"],
      priorities: ["high"],
    },
    sort: { field: "dueDate", order: "asc" },
    groupBy: "none",
    visible: [
      "id",
      "title",
      "status",
      "priority",
      "project",
      "dueDate",
      "estimateMinutes",
    ],
    showEmptyGroups: false,
  },

  projects: {
    filters: {
      statuses: ["todo", "doing", "done"],
      priorities: ["low", "normal", "high"],
    },
    sort: { field: "priority", order: "desc" },
    groupBy: "project",
    visible: [
      "id",
      "title",
      "status",
      "priority",
      "dueDate",
      "estimateMinutes",
    ],
    showEmptyGroups: true,
  },

  completed: {
    filters: {
      statuses: ["done"],
      priorities: ["low", "normal", "high"],
    },
    sort: { field: "dueDate", order: "desc" },
    groupBy: "none",
    visible: ["id", "title", "project", "dueDate", "estimateMinutes"],
    showEmptyGroups: false,
  },
};

export const getProfile = (name: string): ProfileResult => {
  if (name === "focus" || name === "projects" || name === "completed") {
    return {
      ok: true,
      name,
      preferences: PROFILES[name],
    };
  }

  return {
    ok: false,
    error: `Невідомий профіль "${name}"`,
  };
};
