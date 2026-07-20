import { useState } from "react";
import { Link } from "react-router";
import { getTasks } from "~/lib/tasks";

export default function Tasks() {
  const [tasks] = useState(() => getTasks());

  return (
    <main>
      <h1>タスク一覧</h1>

      {tasks.length === 0 ? (
        <p>登録されたタスクはありません。</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <input type="checkbox" checked={task.completed} readOnly />
              <Link to={`/tasks/${task.id}`}>{task.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
