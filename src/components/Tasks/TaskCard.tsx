import React from 'react';
import { Calendar, User, Tag, MoreVertical, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Task } from '../../types';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const priorityColors = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  urgent: 'bg-red-100 text-red-800',
};

const statusIcons = {
  'todo': Clock,
  'in-progress': AlertCircle,
  'done': CheckCircle,
};

export function TaskCard({ task, onEdit, onDelete, onToggleStatus }: TaskCardProps) {
  const StatusIcon = statusIcons[task.status];
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3">
          <button
            onClick={() => onToggleStatus(task.id)}
            className={cn(
              'mt-0.5 p-1 rounded-full transition-colors',
              task.status === 'done' 
                ? 'text-green-600 hover:text-green-700' 
                : 'text-gray-400 hover:text-gray-600'
            )}
          >
            <StatusIcon className="h-4 w-4" />
          </button>
          <div className="flex-1">
            <h3 className={cn(
              'font-medium text-gray-900 mb-1',
              task.status === 'done' && 'line-through text-gray-500'
            )}>
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-gray-600 mb-2">{task.description}</p>
            )}
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          className="p-1 h-6 w-6"
          onClick={() => onEdit(task)}
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-3">
          <span className={cn(
            'px-2 py-1 rounded-full font-medium',
            priorityColors[task.priority]
          )}>
            {task.priority}
          </span>
          
          {task.dueDate && (
            <div className={cn(
              'flex items-center space-x-1',
              isOverdue ? 'text-red-600' : 'text-gray-500'
            )}>
              <Calendar className="h-3 w-3" />
              <span>{new Date(task.dueDate).toLocaleDateString()}</span>
            </div>
          )}
          
          {task.assignee && (
            <div className="flex items-center space-x-1 text-gray-500">
              <User className="h-3 w-3" />
              <span>{task.assignee}</span>
            </div>
          )}
        </div>
        
        {task.tags.length > 0 && (
          <div className="flex items-center space-x-1 text-gray-500">
            <Tag className="h-3 w-3" />
            <span>{task.tags.slice(0, 2).join(', ')}</span>
            {task.tags.length > 2 && <span>+{task.tags.length - 2}</span>}
          </div>
        )}
      </div>
    </div>
  );
}