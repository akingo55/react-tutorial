import { useState } from "react";
import { Link } from "react-router";
import { getTasks } from "~/lib/tasks";

export default function Tasks() {
  const [tasks] = useState(() => getTasks());

  return (
    <main>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">タスク一覧</h1>
        <Link
          to="/tasks/new"
          className="rounded-md bg-slate-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-700"
        >
          新しいタスクを作成する
        </Link>
      </div>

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
