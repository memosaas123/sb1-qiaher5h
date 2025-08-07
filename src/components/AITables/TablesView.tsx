import React, { useState } from 'react';
import { Plus, Search, Sparkles } from 'lucide-react';
import { AITable } from '../../types';
import { AITableCreator } from './AITableCreator';
import { TableView } from './TableView';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface TablesViewProps {
  tables: AITable[];
  onCreateTable: (table: AITable) => void;
  onUpdateTable: (table: AITable) => void;
  onDeleteTable: (id: string) => void;
}

export function TablesView({ tables, onCreateTable, onUpdateTable, onDeleteTable }: TablesViewProps) {
  const [isCreatorOpen, setIsCreatorOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState<AITable | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTables = tables.filter(table =>
    table.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    table.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateTable = (table: AITable) => {
    onCreateTable(table);
    setIsCreatorOpen(false);
  };

  if (selectedTable) {
    return (
      <div className="p-6">
        <div className="mb-4">
          <Button
            variant="ghost"
            onClick={() => setSelectedTable(null)}
            className="mb-4"
          >
            ← Back to Tables
          </Button>
        </div>
        <TableView
          table={selectedTable}
          onUpdateTable={(updatedTable) => {
            onUpdateTable(updatedTable);
            setSelectedTable(updatedTable);
          }}
          onDeleteTable={(id) => {
            onDeleteTable(id);
            setSelectedTable(null);
          }}
        />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">AI Tables</h1>
        <Button onClick={() => setIsCreatorOpen(true)}>
          <Sparkles className="h-4 w-4 mr-2" />
          Generate Table
        </Button>
      </div>

      {tables.length === 0 && !isCreatorOpen ? (
        <div className="text-center py-12">
          <AITableCreator onCreateTable={handleCreateTable} />
        </div>
      ) : (
        <>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search tables..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTables.map((table) => (
              <div
                key={table.id}
                onClick={() => setSelectedTable(table)}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md cursor-pointer transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">{table.name}</h3>
                  {table.aiGenerated && (
                    <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                      <Sparkles className="h-3 w-3" />
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-4">{table.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{table.columns.length} columns</span>
                  <span>{table.rows.length} rows</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <Modal
        isOpen={isCreatorOpen}
        onClose={() => setIsCreatorOpen(false)}
        title="Generate AI Table"
        className="sm:max-w-3xl"
      >
        <AITableCreator
          onCreateTable={handleCreateTable}
        />
      </Modal>
    </div>
  );
}