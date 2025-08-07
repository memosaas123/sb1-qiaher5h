import React, { useState } from 'react';
import { Task, AITable, Project } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { usePromo } from './hooks/usePromo';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { TaskView } from './components/Tasks/TaskView';
import { TablesView } from './components/AITables/TablesView';
import { CalendarView } from './components/Calendar/CalendarView';
import { Dashboard } from './components/Dashboard/Dashboard';
import { TaskForm } from './components/Tasks/TaskForm';
import { AITableCreator } from './components/AITables/AITableCreator';
import { Modal } from './components/ui/Modal';
import { PromoModal } from './components/Promo/PromoModal';
import { PromoBanner } from './components/Promo/PromoBanner';
import { FeatureSpotlight } from './components/Promo/FeatureSpotlight';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [tasks, setTasks] = useLocalStorage<Task[]>('productivity-tasks', []);
  const [tables, setTables] = useLocalStorage<AITable[]>('productivity-tables', []);
  const [projects, setProjects] = useLocalStorage<Project[]>('productivity-projects', []);
  
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showTableModal, setShowTableModal] = useState(false);
  
  const {
    showBanner,
    showModal,
    shouldShowSpotlight,
    closeBanner,
    openModal,
    closeModal,
    dismissSpotlight
  } = usePromo();

  const createTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === id 
        ? { ...task, ...updates, updatedAt: new Date().toISOString() }
        : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const createTable = (table: AITable) => {
    setTables(prev => [...prev, table]);
  };

  const updateTable = (updatedTable: AITable) => {
    setTables(prev => prev.map(table => 
      table.id === updatedTable.id ? updatedTable : table
    ));
  };

  const deleteTable = (id: string) => {
    setTables(prev => prev.filter(table => table.id !== id));
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'tasks':
        return (
          <TaskView
            tasks={tasks}
            onCreateTask={createTask}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
          />
        );
      case 'tables':
        return (
          <TablesView
            tables={tables}
            onCreateTable={createTable}
            onUpdateTable={updateTable}
            onDeleteTable={deleteTable}
          />
        );
      case 'calendar':
        return <CalendarView tasks={tasks} />;
      case 'dashboard':
        return <Dashboard 
          tasks={tasks} 
          tables={tables} 
          onCreateTable={() => setShowTableModal(true)}
        />;
      case 'projects':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Projects</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <p className="text-gray-600">Project management features coming soon...</p>
            </div>
          </div>
        );
      case 'analytics':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Analytics</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <p className="text-gray-600">Analytics dashboard coming soon...</p>
            </div>
          </div>
        );
      case 'ai-assistant':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">AI Assistant</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <p className="text-gray-600">AI assistant features coming soon...</p>
            </div>
          </div>
        );
      case 'team':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Team</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <p className="text-gray-600">Team collaboration features coming soon...</p>
            </div>
          </div>
        );
      default:
        return <Dashboard tasks={tasks} tables={tables} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {showBanner && (
        <PromoBanner
          onClose={closeBanner}
          onOpenPromo={openModal}
        />
      )}
      
      <Header
        onCreateTask={() => setShowTaskModal(true)}
        onCreateTable={() => setShowTableModal(true)}
        currentView={currentView}
      />
      
      <div className="flex">
        <Sidebar
          currentView={currentView}
          onViewChange={setCurrentView}
        />
        
        <main className="flex-1">
          {shouldShowSpotlight && currentView === 'dashboard' && (
            <div className="p-6 pb-0">
              <FeatureSpotlight
                onTryFeature={() => {
                  setShowTableModal(true);
                  dismissSpotlight();
                }}
              />
            </div>
          )}
          {renderCurrentView()}
        </main>
      </div>

      <Modal
        isOpen={showTaskModal}
        onClose={() => setShowTaskModal(false)}
        title="Create New Task"
        className="sm:max-w-md"
      >
        <TaskForm
          onSubmit={(taskData) => {
            createTask(taskData);
            setShowTaskModal(false);
          }}
          onCancel={() => setShowTaskModal(false)}
        />
      </Modal>

      <Modal
        isOpen={showTableModal}
        onClose={() => setShowTableModal(false)}
        title="Generate AI Table"
        className="sm:max-w-3xl"
      >
        <AITableCreator
          onCreateTable={(table) => {
            createTable(table);
            setShowTableModal(false);
          }}
        />
      </Modal>

      <PromoModal
        isOpen={showModal}
        onClose={closeModal}
      />
    </div>
  );
}

export default App;