export type TaskStatus = "todo" | "done";
export type TaskPriority = "low" | "medium" | "high";

export type Task = {
  id: number;
  title: string;
  subject: string;
  priority: TaskPriority;
  dueDate: string | null;
  status: TaskStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
};

export type NewTaskInput = {
  title: string;
  subject: string;
  priority: TaskPriority;
  dueDate?: string | null;
  notes?: string | null;
};

export type UpdateTaskInput = Partial<NewTaskInput> & {
  status?: TaskStatus;
};
