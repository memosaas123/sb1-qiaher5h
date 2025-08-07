import React from 'react';
import { 
  Calendar, 
  CheckSquare, 
  Table, 
  BarChart3, 
  Folder, 
  Users,
  Home,
  Sparkles
} from 'lucide-react';
import { cn } from '../../utils/cn';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

const navigation = [
  { name: 'Dashboard', icon: Home, value: 'dashboard' },
  { name: 'Tasks', icon: CheckSquare, value: 'tasks' },
  { name: 'Calendar', icon: Calendar, value: 'calendar' },
  { name: 'AI Tables', icon: Table, value: 'tables' },
  { name: 'Projects', icon: Folder, value: 'projects' },
  { name: 'Analytics', icon: BarChart3, value: 'analytics' },
  { name: 'AI Assistant', icon: Sparkles, value: 'ai-assistant' },
  { name: 'Team', icon: Users, value: 'team' },
];

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 min-h-screen">
      <nav className="mt-8 px-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.value;
            
            return (
              <li key={item.name}>
                <button
                  onClick={() => onViewChange(item.value)}
                  className={cn(
                    'group flex items-center w-full px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                    isActive
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  )}
                >
                  <Icon
                    className={cn(
                      'mr-3 h-5 w-5',
                      isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                    )}
                  />
                  {item.name}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}