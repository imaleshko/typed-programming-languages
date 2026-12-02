import type { Priority, Status, TaskCard } from "./task.js";
import type { DeepPartial, DeepReadonly } from "./mappedTypes.js";

export type TaskCardField = keyof TaskCard;
export type SortOrder = "asc" | "desc";
export type Groups = "status" | "project" | "none";
export type PreferencesPatch = DeepPartial<DashboardPreferences>;

export type DashboardPreferences = {
  filters: {
    statuses: Status[];
    priorities: Priority[];
  };
  sort: {
    field: TaskCardField;
    order: SortOrder;
  };
  groupBy: Groups;
  visible: TaskCardField[];
  showEmptyGroups: boolean;
};

export const mergePreferences = (
  base: DeepReadonly<DashboardPreferences>,
  patch: PreferencesPatch,
): DashboardPreferences => {
  return {
    filters: {
      statuses: [...(patch.filters?.statuses ?? base.filters.statuses)],
      priorities: [...(patch.filters?.priorities ?? base.filters.priorities)],
    },
    sort: {
      field: patch.sort?.field ?? base.sort.field,
      order: patch.sort?.order ?? base.sort.order,
    },
    groupBy: patch.groupBy ?? base.groupBy,
    visible: [...(patch.visible ?? base.visible)],
    showEmptyGroups: patch.showEmptyGroups ?? base.showEmptyGroups,
  };
};
