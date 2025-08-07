import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

interface FeatureSpotlightProps {
  onTryFeature: () => void;
}

export function FeatureSpotlight({ onTryFeature }: FeatureSpotlightProps) {
  return (
    <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
      <div className="flex items-start space-x-4">
        <div className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Try AI Table Generation
          </h3>
          <p className="text-gray-600 mb-4">
            Describe what you need and watch AI create a perfectly structured table with sample data. 
            Perfect for project management, inventory tracking, and more.
          </p>
          
          <div className="flex items-center space-x-3">
            <Button onClick={onTryFeature} size="sm">
              Generate AI Table
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <span className="text-sm text-gray-500">
              No signup required
            </span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-purple-200">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Popular templates:</span>
            <div className="flex space-x-2">
              <span className="px-2 py-1 bg-white rounded-full text-xs font-medium text-gray-700">
                Project Management
              </span>
              <span className="px-2 py-1 bg-white rounded-full text-xs font-medium text-gray-700">
                Inventory
              </span>
              <span className="px-2 py-1 bg-white rounded-full text-xs font-medium text-gray-700">
                Content Calendar
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}