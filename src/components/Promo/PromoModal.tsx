import React, { useState } from 'react';
import { X, Sparkles, CheckSquare, Calendar, Table, Users, Zap, Star } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

interface PromoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const features = [
  {
    icon: CheckSquare,
    title: 'Smart Task Management',
    description: 'Organize tasks with priorities, deadlines, and dependencies',
    color: 'text-blue-500'
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Tables',
    description: 'Generate structured data tables with natural language',
    color: 'text-purple-500'
  },
  {
    icon: Calendar,
    title: 'Calendar Integration',
    description: 'Visual scheduling with deadline tracking',
    color: 'text-green-500'
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Real-time collaboration for team productivity',
    color: 'text-orange-500'
  }
];

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    features: [
      'Up to 50 tasks',
      '3 AI table generations',
      'Basic calendar view',
      'Personal workspace'
    ],
    popular: false,
    cta: 'Get Started Free'
  },
  {
    name: 'Pro',
    price: '$9',
    period: 'per month',
    features: [
      'Unlimited tasks',
      'Unlimited AI tables',
      'Advanced calendar features',
      'Team collaboration',
      'Priority support',
      'Export capabilities'
    ],
    popular: true,
    cta: 'Start Free Trial'
  },
  {
    name: 'Enterprise',
    price: '$29',
    period: 'per month',
    features: [
      'Everything in Pro',
      'Advanced analytics',
      'Custom integrations',
      'SSO authentication',
      'Dedicated support',
      'Custom branding'
    ],
    popular: false,
    cta: 'Contact Sales'
  }
];

export function PromoModal({ isOpen, onClose }: PromoModalProps) {
  const [activeTab, setActiveTab] = useState<'features' | 'pricing'>('features');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div 
          className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
          onClick={onClose}
        />
        
        <div className="inline-block transform overflow-hidden rounded-xl bg-white text-left align-bottom shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-4xl sm:align-middle">
          {/* Header */}
          <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 px-6 py-8 text-white">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <Zap className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold mb-2">Supercharge Your Productivity</h2>
              <p className="text-blue-100 text-lg">
                The all-in-one workspace that adapts to your workflow
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('features')}
                className={cn(
                  'flex-1 py-4 px-6 text-center font-medium transition-colors',
                  activeTab === 'features'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                )}
              >
                Features
              </button>
              <button
                onClick={() => setActiveTab('pricing')}
                className={cn(
                  'flex-1 py-4 px-6 text-center font-medium transition-colors',
                  activeTab === 'pricing'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                )}
              >
                Pricing
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="p-6">
            {activeTab === 'features' && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Everything you need to stay organized
                  </h3>
                  <p className="text-gray-600">
                    Powerful features designed to boost your productivity
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div key={index} className="flex items-start space-x-4 p-4 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                        <div className={cn('p-2 rounded-lg bg-gray-100', feature.color)}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {feature.title}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 text-center">
                  <Sparkles className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    AI-Powered Intelligence
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Let AI help you create structured data tables, suggest task priorities, 
                    and optimize your workflow automatically.
                  </p>
                  <Button onClick={onClose}>
                    Try AI Features Now
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Choose your plan
                  </h3>
                  <p className="text-gray-600">
                    Start free, upgrade when you need more power
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {plans.map((plan, index) => (
                    <div
                      key={index}
                      className={cn(
                        'relative rounded-lg border p-6 text-center',
                        plan.popular
                          ? 'border-blue-500 ring-2 ring-blue-500 ring-opacity-20'
                          : 'border-gray-200'
                      )}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500 text-white">
                            <Star className="h-3 w-3 mr-1" />
                            Most Popular
                          </div>
                        </div>
                      )}
                      
                      <h4 className="text-xl font-bold text-gray-900 mb-2">
                        {plan.name}
                      </h4>
                      <div className="mb-4">
                        <span className="text-3xl font-bold text-gray-900">
                          {plan.price}
                        </span>
                        <span className="text-gray-600">/{plan.period}</span>
                      </div>
                      
                      <ul className="space-y-2 mb-6 text-sm text-gray-600">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center">
                            <CheckSquare className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      <Button
                        variant={plan.popular ? 'primary' : 'outline'}
                        className="w-full"
                        onClick={onClose}
                      >
                        {plan.cta}
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="text-center text-sm text-gray-500">
                  All plans include 14-day free trial • No credit card required
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}