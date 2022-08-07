export interface Project {
  id: number;
  title: string;
  startDate: string;
  endDate: string;
  tasks: TasksGroup[];
}

export enum TaskStatus {
  NOT_STARTED = 'Not Started',
  IN_WORK = 'In Work',
  REVIEW = 'Review',
  DONE = 'Done',
}

export interface TasksGroup {
  status: TaskStatus;
  items: Task[];
}
export interface Task {
  id: number;
  category: string;
  name: string;
  members: string[];
  files: number;
  comments: number;
}
