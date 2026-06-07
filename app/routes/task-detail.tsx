import { useParams } from "react-router";

const tasks = [
  { id: "1", title: "Reactのコンポーネントを理解する" },
  { id: "2", title: "React Routerで画面遷移する" },
  { id: "3", title: "タスク一覧画面を作る" },
];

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
