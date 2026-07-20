export type Task = {
  id: string;
  title: string;
  completed: boolean;
};

const STORAGE_KEY = "tasks";

export function getTasks(): Task[] {
  const savedTasks = localStorage.getItem(STORAGE_KEY);

  if (!savedTasks) {
    return [];
  }

  return JSON.parse(savedTasks);
}

export function saveTasks(tasks: Task[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function addTask(title: string) {
  const tasks = getTasks();

  const newTask: Task = {
    id: crypto.randomUUID(),
    title,
    completed: false,
  };

  const nextTasks = [...tasks, newTask];

  saveTasks(nextTasks);

  return newTask;
}
