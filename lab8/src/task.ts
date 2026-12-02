export type Status = "todo" | "doing" | "done";
export type Priority = "low" | "normal" | "high";

export type Task = {
  id: number;
  title: string;
  status: Status;
  priority: Priority;
  project: {
    name: string;
    color: string;
  };
  dueDate?: string;
  estimateMinutes?: number;
};

export type TaskCard = Pick<Task, "id" | "title" | "status" | "priority"> & {
  project: Task["project"]["name"];
  dueDate: NonNullable<Task["dueDate"]> | "без терміну";
  estimateMinutes: NonNullable<Task["estimateMinutes"]> | "без оцінки";
};

export type NewTask = Omit<Task, "id">;
