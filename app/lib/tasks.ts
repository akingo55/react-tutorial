export type Task = {
  id: string;
  title: string;
  completed: boolean;
  description?: string;
  dueDate?: string;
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

export function addTask(title: string, description?: string, dueDate?: string): Task {
  const tasks = getTasks();

  const newTask: Task = {
    id: crypto.randomUUID(),
    title,
    completed: false,
    description,
    dueDate,
  };

  const nextTasks = [...tasks, newTask];

  saveTasks(nextTasks);

  return newTask;
}

export function updateTaskCompleted(id: string, completed: boolean) {
  const tasks = getTasks();

  const nextTasks = tasks.map((task) => {
    if (task.id === id) {
      return { ...task, completed };
    }

    return task;
  });

  saveTasks(nextTasks);
  return nextTasks;
}

export function updateTask(id: string, title: string, description?: string, dueDate?: string) {
  const tasks = getTasks();
  const nextTasks = tasks.map((task) => {
    if (task.id === id) {
      return { ...task, title, description, dueDate };
    }

    return task;
  });

  saveTasks(nextTasks);
  return nextTasks;
}

export function deleteTask(id: string) {
  const tasks = getTasks();
  const nextTasks = tasks.filter((task) => task.id !== id);

  saveTasks(nextTasks);
  return nextTasks;
}
