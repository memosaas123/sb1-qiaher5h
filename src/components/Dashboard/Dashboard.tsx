import React from 'react';
import { 
  CheckSquare, 
  Calendar, 
  Table, 
  TrendingUp, 
  Clock,
  Users,
  Target,
  Activity,
  Sparkles
} from 'lucide-react';
import { Task, AITable } from '../../types';
import { Button } from '../ui/Button';

interface DashboardProps {
  tasks: Task[];
  tables: AITable[];
  onCreateTable?: () => void;
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  subtitle?: string;
}

function StatCard({ title, value, icon, color, subtitle }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export function Dashboard({ tasks, tables, onCreateTable }: DashboardProps) {
  const completedTasks = tasks.filter(task => task.status === 'done').length;
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress').length;
  const overdueTasks = tasks.filter(task => 
    task.dueDate && 
    new Date(task.dueDate) < new Date() && 
    task.status !== 'done'
  ).length;
  
  const urgentTasks = tasks.filter(task => task.priority === 'urgent' && task.status !== 'done').length;
  const completionRate = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  const recentTasks = tasks
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  const recentTables = tables
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-600">
          Welcome back! Here's what's happening with your workspace.
        </p>
      </div>

      {tasks.length === 0 && tables.length === 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 text-center border border-blue-200">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome to ProductivityHub!
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Get started by creating your first task or let AI generate a structured table for your workflow.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Button onClick={onCreateTable}>
              <Sparkles className="h-4 w-4 mr-2" />
              Try AI Tables
            </Button>
            <Button variant="outline">
              <CheckSquare className="h-4 w-4 mr-2" />
              Create Task
            </Button>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Tasks"
          value={tasks.length}
          icon={<CheckSquare className="h-6 w-6 text-white" />}
          color="bg-blue-500"
        />
        <StatCard
          title="Completed"
          value={completedTasks}
          icon={<Target className="h-6 w-6 text-white" />}
          color="bg-green-500"
          subtitle={`${completionRate}% completion rate`}
        />
        <StatCard
          title="In Progress"
          value={inProgressTasks}
          icon={<Activity className="h-6 w-6 text-white" />}
          color="bg-orange-500"
        />
        <StatCard
          title="Overdue"
          value={overdueTasks}
          icon={<Clock className="h-6 w-6 text-white" />}
          color="bg-red-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Tasks</h3>
            {recentTasks.length > 0 ? (
              <div className="space-y-3">
                {recentTasks.map(task => (
                  <div key={task.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{task.title}</p>
                      <p className="text-sm text-gray-500">
                        {task.priority} priority • {task.status}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {task.dueDate && (
                        <span className="text-xs text-gray-500">
                          {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        task.status === 'done' 
                          ? 'bg-green-100 text-green-800'
                          : task.status === 'in-progress'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No tasks yet</p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Urgent Tasks</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  urgentTasks > 0 ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {urgentTasks}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">AI Tables</span>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  {tables.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Completion Rate</span>
                <span className="text-sm font-medium text-gray-900">{completionRate}%</span>
              </div>
            </div>
          </div>

          {recentTables.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Tables</h3>
              <div className="space-y-3">
                {recentTables.map(table => (
                  <div key={table.id} className="flex items-start space-x-3">
                    <Table className="h-4 w-4 text-gray-400 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {table.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {table.rows.length} rows • {table.columns.length} columns
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}