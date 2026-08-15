import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { updateTaskCompleted, getTasks, deleteTask } from "~/lib/tasks";

export default function Tasks() {
  const [tasks, setTasks] = useState(() => getTasks());
  const navigate = useNavigate();

  function handleCompletedChange(id: string, completed: boolean) {
    const nextTasks = updateTaskCompleted(id, completed);
    setTasks(nextTasks);

    navigate("/tasks", {
      replace: true,
      state: {
        message: "タスクを完了にしました",
        type: "success"
      }
    })
  }

  function handleDelete(id: string) {
    if (!window.confirm("本当に削除しますか？")) {
      return;
    }

    const nextTasks = deleteTask(id)
    setTasks(nextTasks);

    navigate("/tasks", {
      replace: true,
      state: {
        message: "タスクを削除しました",
        type: "success"
      }
    })
  }

  return (
    <main className="space-y-6">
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
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={(event) => handleCompletedChange(task.id, event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-800 focus:ring-slate-500"
                />
                <Link
                  to={`/tasks/${task.id}`}
                  className={task.completed ? "text-slate-400 line-through" : "text-slate-900 hover:text-slate-600" }
                >{task.title}</Link>

                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/tasks/${task.id}/edit`)}
                    className="rounded-md border border-slate-200 px-3 py-1 text-sm font-medium text-slate-700 hover:bg-slate-50">
                    更新
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(task.id)}
                    className="rounded-md border border-red-200 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-50">
                    削除
                  </button>
                </div>

              </li>
            ))}
          </ul>
        )}
    </main>
  );
}
