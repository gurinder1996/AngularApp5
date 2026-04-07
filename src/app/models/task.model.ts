// task model - defines what a task looks like
// using an interface so angular knows the shape of our data
export type Priority = 'Low' | 'Medium' | 'High';

export interface Task {
    id: string;
    title: string;
    description?: string; // optional field
    dueDate?: string; // iso string like '2026-03-15'
    priority: Priority;
    completed: boolean;
    createdAt: string;
}
