import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("tasks", "routes/tasks.tsx"),
  route("tasks/new", "routes/tasks-new.tsx"),
  route("tasks/:taskId", "routes/task-detail.tsx"),
  route("tasks/:taskId/edit", "routes/task-edit.tsx"),
] satisfies RouteConfig;
