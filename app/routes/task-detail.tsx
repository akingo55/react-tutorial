import { Link, useParams } from "react-router";
import { getTasks } from "~/lib/tasks";
import { getTodayInJst } from "~/lib/date";


export default function TaskDetail() {
  const params = useParams();
  const tasks = getTasks();
  const task = tasks.find((t) => t.id === params.taskId);
  const isOverdue = task && task.dueDate && task.dueDate < getTodayInJst();

  if (!task) {
    return (
      <main className="space-y-6">
        <Link
          to="/tasks"
          className="inline-flex text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          タスク一覧に戻る
        </Link>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900">
            タスクが見つかりませんでした
          </h1>
          <p className="text-sm text-slate-600">
            タスクが削除されたか、URLが間違っている可能性があります。
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          to="/tasks"
          className="inline-flex text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          タスク一覧に戻る
        </Link>

        <div className="flex items-center gap-2">
          { isOverdue && (
            <span className="rounded-md bg-red-50 px-3 py-1 text-sm font-medium text-red-700">
              締切日を超過しています
            </span>
          )}

          <span
            className={
              task.completed
                ? "rounded-md bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700"
                : "rounded-md bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
            }
          >
            {task.completed ? "完了" : "未完了"}
          </span>
        </div>
      </div>

      <section className="space-y-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900">
            {task.title}
          </h1>
          <p className="text-sm text-slate-500">
            タスクID: {task.id}
          </p>
        </header>

        <div className="border-t border-slate-200 pt-5">
          <h2 className="text-sm font-semibold text-slate-700">
            タスクの詳細
          </h2>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-900">
            詳細: {task.description || "詳細なし"}
          </p>
        </div>

        <div className="border-t border-slate-200 pt-5">
          <h2 className="text-sm font-semibold text-slate-700">
            締切日
          </h2>
          <p className="mt-2 text-sm text-slate-900">
            {task.dueDate || "締切が設定されていません"}
          </p>
        </div>

      </section>
    </main>
  );
}
