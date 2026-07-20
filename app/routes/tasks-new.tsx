import { useNavigate } from "react-router";
import { addTask } from "~/lib/tasks";

export default function TaskNew() {
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") || "").trim();

    if (!title) {
      return;
    }

    addTask(title);
    navigate("/tasks");
  }

  return (
    <main>
      <h1>新しいタスクを作る</h1>

      <form onSubmit={handleSubmit}>
        <label>
          タスク名
          <input type="text" name="title" />
        </label>

        <button type="submit">作成する</button>
      </form>
    </main>
  );
}
