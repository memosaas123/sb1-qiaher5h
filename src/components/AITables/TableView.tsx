import React, { useState } from 'react';
import { Edit3, Trash2, Plus, Download, Sparkles } from 'lucide-react';
import { AITable, TableColumn, TableRow } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

interface TableViewProps {
  table: AITable;
  onUpdateTable: (table: AITable) => void;
  onDeleteTable: (id: string) => void;
}

export function TableView({ table, onUpdateTable, onDeleteTable }: TableViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingRow, setEditingRow] = useState<string | null>(null);
  const [newRowData, setNewRowData] = useState<Record<string, any>>({});

  const handleCellEdit = (rowId: string, columnId: string, value: any) => {
    const updatedRows = table.rows.map(row => 
      row.id === rowId 
        ? { ...row, data: { ...row.data, [columnId]: value } }
        : row
    );
    
    onUpdateTable({ ...table, rows: updatedRows });
  };

  const handleAddRow = () => {
    const newRow: TableRow = {
      id: `row-${Date.now()}`,
      data: table.columns.reduce((acc, col) => ({ ...acc, [col.id]: '' }), {})
    };
    
    onUpdateTable({
      ...table,
      rows: [...table.rows, newRow]
    });
    
    setEditingRow(newRow.id);
  };

  const handleDeleteRow = (rowId: string) => {
    const updatedRows = table.rows.filter(row => row.id !== rowId);
    onUpdateTable({ ...table, rows: updatedRows });
  };

  const renderCellValue = (column: TableColumn, value: any, isEditing: boolean, onChange: (value: any) => void) => {
    if (!isEditing) {
      if (column.type === 'checkbox') {
        return (
          <input
            type="checkbox"
            checked={!!value}
            onChange={(e) => onChange(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        );
      }
      return <span>{String(value || '')}</span>;
    }

    switch (column.type) {
      case 'select':
        return (
          <select
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className="w-full border-0 bg-transparent focus:ring-0 text-sm"
          >
            <option value="">Select...</option>
            {column.options?.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      case 'date':
        return (
          <input
            type="date"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className="w-full border-0 bg-transparent focus:ring-0 text-sm"
          />
        );
      case 'number':
        return (
          <input
            type="number"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className="w-full border-0 bg-transparent focus:ring-0 text-sm"
          />
        );
      case 'checkbox':
        return (
          <input
            type="checkbox"
            checked={!!value}
            onChange={(e) => onChange(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        );
      default:
        return (
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className="w-full border-0 bg-transparent focus:ring-0 text-sm"
          />
        );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <h2 className="text-xl font-semibold text-gray-900">{table.name}</h2>
              {table.aiGenerated && (
                <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                  <Sparkles className="h-3 w-3 mr-1" />
                  AI Generated
                </div>
              )}
            </div>
            <p className="text-sm text-gray-600">{table.description}</p>
            {table.prompt && (
              <p className="text-xs text-gray-500 mt-1">
                <span className="font-medium">Prompt:</span> "{table.prompt}"
              </p>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddRow}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Row
            </Button>
            <Button
              variant="outline"
              size="sm"
            >
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDeleteTable(table.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              {table.columns.map((column) => (
                <th
                  key={column.id}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {column.name}
                  {column.required && <span className="text-red-500 ml-1">*</span>}
                  <span className="ml-2 text-gray-400">({column.type})</span>
                </th>
              ))}
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {table.rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {table.columns.map((column) => (
                  <td
                    key={column.id}
                    className="px-4 py-3 whitespace-nowrap text-sm text-gray-900"
                  >
                    {renderCellValue(
                      column,
                      row.data[column.id],
                      editingRow === row.id,
                      (value) => handleCellEdit(row.id, column.id, value)
                    )}
                  </td>
                ))}
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingRow(editingRow === row.id ? null : row.id)}
                    >
                      <Edit3 className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteRow(row.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}