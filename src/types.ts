export type ISODate = string; // YYYY-MM-DD

export interface Task {
  id: string;
  title: string;
  icon: string;
  order: number;
  createdAt: string;
}

export interface ChildProfile {
  id: string;
  name: string;
  password: string;
  createdAt: string;
  tasks: Task[];
  history: Record<ISODate, string[]>; // completed task ids per day
}

export interface DailyProgressSummary {
  date: ISODate;
  completed: number;
  total: number;
}
