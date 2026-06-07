import { Link } from "react-router";

const tasks = [
  { id: 1, title: "タスク1", completed: false },
  { id: 2, title: "タスク2", completed: true },
  { id: 3, title: "タスク3", completed: false },
]
export default function Tasks() {
  return (
    <main>
      <h1>タスク一覧</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input type="checkbox" checked={task.completed} readOnly />
            <Link to={`/tasks/${task.id}`}>{task.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
