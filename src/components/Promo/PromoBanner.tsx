import React from 'react';
import { Sparkles, X } from 'lucide-react';
import { Button } from '../ui/Button';

interface PromoBannerProps {
  onClose: () => void;
  onOpenPromo: () => void;
}

export function PromoBanner({ onClose, onOpenPromo }: PromoBannerProps) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <Sparkles className="h-5 w-5 animate-pulse" />
          <span className="font-medium">
            🎉 Welcome to ProductivityHub! Discover powerful features to boost your workflow.
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onOpenPromo}
            className="text-white hover:bg-white/20 border-white/30"
          >
            Learn More
          </Button>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}