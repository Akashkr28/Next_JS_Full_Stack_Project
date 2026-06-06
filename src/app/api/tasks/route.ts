import { ok, fail } from "@/lib/api-response";
import { createTask, listTasks } from "@/lib/tasks";
import { validateNewTask } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return ok(listTasks(), "Tasks fetched.");
  } catch (error) {
    return fail("Could not fetch tasks.", 500, getErrorMessage(error));
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const input = validateNewTask(payload);
    const task = createTask(input);
    return ok(task, "Task created.", 201);
  } catch (error) {
    return fail("Could not create task.", 400, getErrorMessage(error));
  }
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Unknown error";
}
