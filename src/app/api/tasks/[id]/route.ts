import { fail, ok } from "@/lib/api-response";
import { deleteTask, getTask, updateTask } from "@/lib/tasks";
import { parseId, validateTaskUpdate } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: Context) {
  try {
    const { id: idParam } = await context.params;
    const task = getTask(parseId(idParam));
    if (!task) {
      return fail("Task not found.", 404);
    }

    return ok(task, "Task fetched.");
  } catch (error) {
    return fail("Could not fetch task.", 400, getErrorMessage(error));
  }
}

export async function PATCH(request: Request, context: Context) {
  try {
    const { id: idParam } = await context.params;
    const id = parseId(idParam);
    const input = validateTaskUpdate(await request.json());
    const task = updateTask(id, input);

    if (!task) {
      return fail("Task not found.", 404);
    }

    return ok(task, "Task updated.");
  } catch (error) {
    return fail("Could not update task.", 400, getErrorMessage(error));
  }
}

export async function PUT(request: Request, context: Context) {
  return PATCH(request, context);
}

export async function DELETE(_request: Request, context: Context) {
  try {
    const { id: idParam } = await context.params;
    const deleted = deleteTask(parseId(idParam));
    if (!deleted) {
      return fail("Task not found.", 404);
    }

    return ok({ id: Number(idParam) }, "Task deleted.");
  } catch (error) {
    return fail("Could not delete task.", 400, getErrorMessage(error));
  }
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Unknown error";
}
