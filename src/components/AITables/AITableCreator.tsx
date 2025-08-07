import React, { useState } from 'react';
import { Sparkles, Lightbulb, Table, Plus } from 'lucide-react';
import { AIService } from '../../services/aiService';
import { AITable } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface AITableCreatorProps {
  onCreateTable: (table: AITable) => void;
}

export function AITableCreator({ onCreateTable }: AITableCreatorProps) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions] = useState(AIService.getSuggestions(''));

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const generatedTable = AIService.generateTableFromPrompt(prompt);
    onCreateTable(generatedTable);
    setPrompt('');
    setIsGenerating(false);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setPrompt(suggestion);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mb-4">
          <Sparkles className="h-8 w-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Table Generator</h2>
        <p className="text-gray-600">
          Describe the table you need, and I'll create a structured template with sample data.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What kind of table do you need?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., 'Create a project management table to track tasks, deadlines, and team members'"
              rows={3}
              className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          
          <Button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Sparkles className="animate-spin h-4 w-4 mr-2" />
                Generating Table...
              </>
            ) : (
              <>
                <Table className="h-4 w-4 mr-2" />
                Generate Table
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <Lightbulb className="h-5 w-5 text-yellow-500 mr-2" />
          <h3 className="font-medium text-gray-900">Quick Suggestions</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="text-left p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors group"
            >
              <div className="flex items-start">
                <Plus className="h-4 w-4 text-gray-400 group-hover:text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                <span className="text-sm text-gray-700 group-hover:text-blue-700">
                  {suggestion}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}