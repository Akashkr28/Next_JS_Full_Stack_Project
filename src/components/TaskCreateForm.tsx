"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createTaskAction, type TaskActionState } from "@/app/actions";

const initialState: TaskActionState = {
  status: "idle",
  message: ""
};

export function TaskCreateForm() {
  const [state, formAction] = useActionState(createTaskAction, initialState);

  return (
    <form className="panel form-grid" action={formAction}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Server Action</p>
          <h2>Quick add task</h2>
        </div>
      </div>

      <label>
        Title
        <input name="title" placeholder="Finish Next.js README" required minLength={3} />
      </label>

      <label>
        Subject
        <input name="subject" placeholder="Web Development" required minLength={2} />
      </label>

      <div className="split">
        <label>
          Priority
          <select name="priority" defaultValue="medium">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <label>
          Due date
          <input name="dueDate" type="date" />
        </label>
      </div>

      <label>
        Notes
        <textarea name="notes" rows={3} placeholder="What should be done?" />
      </label>

      <SubmitButton />

      {state.message ? (
        <p className={state.status === "error" ? "message error" : "message success"}>{state.message}</p>
      ) : null}
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button className="button primary" type="submit" disabled={pending}>
      {pending ? "Adding..." : "Add with Server Action"}
    </button>
  );
}
