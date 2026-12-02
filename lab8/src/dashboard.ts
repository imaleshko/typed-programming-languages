import type { Priority, Status, Task, TaskCard } from "./task.js";
import type { DashboardPreferences, TaskCardField } from "./preferences.js";
import type { CellFormatters, DeepReadonly } from "./mappedTypes.js";

export type DashboardResult = ReturnType<typeof buildDashboard>;

const ALL_STATUSES: readonly Status[] = ["todo", "doing", "done"];

const STATUS_UKR: Record<Status, string> = {
  todo: "Виконати",
  doing: "Виконується",
  done: "Завершено",
};

const PRIORITY_UKR: Record<Priority, string> = {
  low: "Низький",
  normal: "Звичайний",
  high: "Високий",
};

export const TASK_CARD_FORMATTERS: CellFormatters<TaskCard> = {
  id: (value) => `№${value}`,
  title: (value) => value,
  status: (value) => STATUS_UKR[value],
  priority: (value) => PRIORITY_UKR[value],
  project: (value) => value,
  dueDate: (value, row) =>
    row.status === "done" ? `${value} (закрито)` : value,
  estimateMinutes: (value) =>
    typeof value === "number" ? `${value} хв` : value,
};

const STATUS_WEIGHT: Record<Status, number> = {
  todo: 0,
  doing: 1,
  done: 2,
};

const PRIORITY_WEIGHT: Record<Priority, number> = {
  low: 0,
  normal: 1,
  high: 2,
};

const getSortValue = (
  task: Task,
  field: TaskCardField,
): string | number | undefined => {
  switch (field) {
    case "id":
      return task.id;
    case "title":
      return task.title;
    case "status":
      return STATUS_WEIGHT[task.status];
    case "priority":
      return PRIORITY_WEIGHT[task.priority];
    case "project":
      return task.project.name;
    case "dueDate":
      return task.dueDate;
    case "estimateMinutes":
      return task.estimateMinutes;
  }
};

const compareTasks = (
  a: Task,
  b: Task,
  sort: DashboardPreferences["sort"],
): number => {
  const aVal = getSortValue(a, sort.field);
  const bVal = getSortValue(b, sort.field);

  if (aVal === undefined && bVal === undefined) return 0;
  if (aVal === undefined) return 1;
  if (bVal === undefined) return -1;

  const direction = sort.order === "asc" ? 1 : -1;

  if (typeof aVal === "number" && typeof bVal === "number") {
    return (aVal - bVal) * direction;
  }

  return String(aVal).localeCompare(String(bVal), "uk") * direction;
};

const formatCell = (card: TaskCard, key: TaskCardField): string => {
  switch (key) {
    case "id":
      return TASK_CARD_FORMATTERS.id(card.id, card);
    case "title":
      return TASK_CARD_FORMATTERS.title(card.title, card);
    case "status":
      return TASK_CARD_FORMATTERS.status(card.status, card);
    case "priority":
      return TASK_CARD_FORMATTERS.priority(card.priority, card);
    case "project":
      return TASK_CARD_FORMATTERS.project(card.project, card);
    case "dueDate":
      return TASK_CARD_FORMATTERS.dueDate(card.dueDate, card);
    case "estimateMinutes":
      return TASK_CARD_FORMATTERS.estimateMinutes(card.estimateMinutes, card);
  }
};

export const buildDashboard = (
  tasks: Task[],
  preferences: DeepReadonly<DashboardPreferences>,
): { total: number; groups: Record<string, TaskCard[]> } => {
  const filtered = tasks.filter(
    (task) =>
      preferences.filters.statuses.includes(task.status) &&
      preferences.filters.priorities.includes(task.priority),
  );

  const sorted = filtered.toSorted((a, b) =>
    compareTasks(a, b, preferences.sort),
  );

  const cards: TaskCard[] = sorted.map((task) => ({
    id: task.id,
    title: task.title,
    status: task.status,
    priority: task.priority,
    project: task.project.name,
    dueDate: task.dueDate ?? "без терміну",
    estimateMinutes: task.estimateMinutes ?? "без оцінки",
  }));

  const groups: Record<string, TaskCard[]> = {};
  const addGroup = (title: string, items: TaskCard[]): void => {
    if (items.length > 0 || preferences.showEmptyGroups) {
      groups[title] = items;
    }
  };

  switch (preferences.groupBy) {
    case "none":
      addGroup("Усі завдання", cards);
      break;

    case "status":
      for (const status of ALL_STATUSES) {
        addGroup(
          STATUS_UKR[status],
          cards.filter((c) => c.status === status),
        );
      }
      break;

    case "project": {
      const projects = [...new Set(tasks.map((t) => t.project.name))];
      for (const project of projects) {
        addGroup(
          project,
          cards.filter((c) => c.project === project),
        );
      }
      break;
    }
  }

  return { total: cards.length, groups };
};

export const printDashboard = (
  result: DashboardResult,
  visible: readonly TaskCardField[],
): void => {
  const groupNames = Object.keys(result.groups);

  if (groupNames.length === 0) {
    console.log("Завдань за вибраними фільтрами не знайдено.");
    return;
  }

  for (const groupName of groupNames) {
    const items = result.groups[groupName];
    console.log(`\n${groupName}: ${items.length}`);

    if (items.length === 0) {
      console.log("порожньо");
      continue;
    }

    for (const card of items) {
      const line = visible.map((key) => formatCell(card, key)).join(" | ");
      console.log(`  - ${line}`);
    }
  }
};
