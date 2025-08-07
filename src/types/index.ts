export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'todo' | 'in-progress' | 'done';
  dueDate?: string;
  assignee?: string;
  tags: string[];
  projectId?: string;
  createdAt: string;
  updatedAt: string;
  dependencies?: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  createdAt: string;
  tasks: Task[];
}

export interface TableColumn {
  id: string;
  name: string;
  type: 'text' | 'number' | 'date' | 'select' | 'multiselect' | 'checkbox' | 'person';
  options?: string[];
  required?: boolean;
}

export interface TableRow {
  id: string;
  data: Record<string, any>;
}

export interface AITable {
  id: string;
  name: string;
  description: string;
  columns: TableColumn[];
  rows: TableRow[];
  createdAt: string;
  aiGenerated: boolean;
  prompt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'owner' | 'admin' | 'member';
}

export interface Workspace {
  id: string;
  name: string;
  description: string;
  members: User[];
  projects: Project[];
  tables: AITable[];
  createdAt: string;
}