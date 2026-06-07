import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "React Task App" },
    { name: "description", content: "A simple task management App" },
  ];
}

export default function Home() {
  return (
    <main>
      <h1>Welcome to React Task App</h1>
      <p>This is a simple task management app built with React and React Router.</p>

      <nav>
        <Link to="/tasks">View Tasks</Link>
      </nav>
    </main>
  );
}
