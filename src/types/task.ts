export type TaskStatus = "Todo" | "In Progress" | "Done";

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  dueDate?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskDto {
  projectId: string;
  title: string;
  status?: TaskStatus;
  dueDate?: string;
}

export interface UpdateTaskDto {
  title?: string;
  status?: TaskStatus;
  dueDate?: string;
}

export interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  deleteTasksByProject: (projectId: string) => void;
  getTasksByProject: (projectId: string) => Task[];
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}
