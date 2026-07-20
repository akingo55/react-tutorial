import { useParams } from "react-router";
import { getTasks } from "~/lib/tasks";

const tasks = getTasks();

export default function TaskDetail() {
  const params = useParams();
  const task = tasks.find((t) => t.id === params.taskId);

  if (!task) {
    return (
      <main>
        <h1>タスクが見つかりませんでした</h1>
      </main>
    );
  }

  return (
    <main>
      <h1>{task.title}</h1>
      <p>タスクID: {task.id}</p>
    </main>
  );
}
