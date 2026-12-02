import type { NewTask, Task } from "./task.js";

const NEW_TASKS: NewTask[] = [
  {
    title: "Виправити баг авторизації",
    status: "todo",
    priority: "high",
    project: { name: "Site", color: "red" },
    dueDate: "2026-12-05",
    estimateMinutes: 90,
  },
  {
    title: "Реалізувати оплату",
    status: "doing",
    priority: "high",
    project: { name: "Site", color: "red" },
    dueDate: "2026-12-05",
    estimateMinutes: 240,
  },
  {
    title: "Оновити іконку",
    status: "todo",
    priority: "normal",
    project: { name: "App", color: "green" },
    dueDate: "2026-12-10",
    estimateMinutes: 30,
  },
  {
    title: "Змінити шрифти",
    status: "doing",
    priority: "low",
    project: { name: "App", color: "green" },
  },
  {
    title: "Оновити сторінку товарів",
    status: "done",
    priority: "high",
    project: { name: "Site", color: "red" },
    dueDate: "2026-12-01",
    estimateMinutes: 120,
  },
  {
    title: "Додати вкладку блогу",
    status: "done",
    priority: "normal",
    project: { name: "Site", color: "red" },
    dueDate: "2026-12-03",
    estimateMinutes: 180,
  },
  {
    title: "Виправити відображення вкладки акаунту",
    status: "todo",
    priority: "high",
    project: { name: "App", color: "green" },
    estimateMinutes: 40,
  },
];

export const INITIAL_TASKS: Task[] = NEW_TASKS.map((task, index) => ({
  id: index + 1,
  ...task,
}));
