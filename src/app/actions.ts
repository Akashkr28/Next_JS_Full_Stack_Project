"use server";

import { revalidatePath } from "next/cache";
import { createTask, deleteCompletedTasks } from "@/lib/tasks";
import { validateNewTask } from "@/lib/validators";

export type TaskActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function createTaskAction(
  _previousState: TaskActionState,
  formData: FormData
): Promise<TaskActionState> {
  try {
    const input = validateNewTask({
      title: formData.get("title"),
      subject: formData.get("subject"),
      priority: formData.get("priority"),
      dueDate: formData.get("dueDate"),
      notes: formData.get("notes")
    });

    createTask(input);
    revalidatePath("/dashboard");

    return {
      status: "success",
      message: "Task added through a Server Action."
    };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Could not create task."
    };
  }
}

export async function clearCompletedAction() {
  deleteCompletedTasks();
  revalidatePath("/dashboard");
}
