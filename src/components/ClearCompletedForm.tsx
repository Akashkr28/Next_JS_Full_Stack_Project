import { clearCompletedAction } from "@/app/actions";

export function ClearCompletedForm() {
  return (
    <form action={clearCompletedAction}>
      <button className="button danger" type="submit">
        Clear completed
      </button>
    </form>
  );
}
