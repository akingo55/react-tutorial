import { Link, useNavigate, useParams } from "react-router";
import { getTasks, updateTask } from "~/lib/tasks";

export default function TaskUpdate() {
  const navigate = useNavigate();
  const tasks = getTasks();
  const params = useParams();
  const task = tasks.find((t) => t.id === params.taskId);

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

  const taskId = task.id;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const dueDate = String(formData.get("dueDate") || "")

    if (!title) {
      navigate(`/tasks/${taskId}`,{
        replace: true,
        state: {
          message: "タスクを更新できませんでした",
          type: "warning"
        }});
      return;
    }

    updateTask(taskId, title, description || undefined, dueDate || undefined);
    navigate(`/tasks/${taskId}`, {
      state: {
        message: "タスクを更新しました",
        type: "success"
      }
    });
  }

  return (
    <main className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">新しいタスク</h1>
        <p className="mt-2 text-sm text-slate-600">
          追加したいタスク名を入力してください。
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="space-y-2">
          <label
            htmlFor="title"
            className="block text-sm font-medium text-slate-700"
          >
            タスク名
          </label>

          <input
            id="title"
            type="text"
            name="title"
            defaultValue={task.title}
            placeholder="例: React Router の復習をする"
            className="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="description"
            className="block text-sm font-medium text-slate-700"
          >
            詳細
          </label>

          <textarea
            id="description"
            name="description"
            defaultValue={task.description}
            placeholder="タスクの詳細を入力してください"
            className="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="dueDate"
            className="block text-sm font-medium text-slate-700"
          >
            締切日
          </label>

          <input
            id="dueDate"
            type="date"
            name="dueDate"
            defaultValue={task.dueDate}
            className="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-slate-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-700"
        >
          更新する
        </button>
      </form>
    </main>
  );
}
