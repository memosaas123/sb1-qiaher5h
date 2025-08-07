import { TableColumn, AITable } from '../types';

interface TableSuggestion {
  name: string;
  description: string;
  columns: TableColumn[];
  sampleData: Record<string, any>[];
}

const TABLE_TEMPLATES: Record<string, TableSuggestion> = {
  'project management': {
    name: 'Project Management',
    description: 'Track project tasks, status, and team assignments',
    columns: [
      { id: 'task', name: 'Task', type: 'text', required: true },
      { id: 'assignee', name: 'Assignee', type: 'person' },
      { id: 'status', name: 'Status', type: 'select', options: ['Not Started', 'In Progress', 'Review', 'Complete'] },
      { id: 'priority', name: 'Priority', type: 'select', options: ['Low', 'Medium', 'High', 'Urgent'] },
      { id: 'dueDate', name: 'Due Date', type: 'date' },
      { id: 'completed', name: 'Completed', type: 'checkbox' }
    ],
    sampleData: [
      { task: 'Design wireframes', assignee: 'John Doe', status: 'In Progress', priority: 'High', dueDate: '2025-01-20', completed: false },
      { task: 'Implement user authentication', assignee: 'Jane Smith', status: 'Not Started', priority: 'Medium', dueDate: '2025-01-25', completed: false }
    ]
  },
  'inventory management': {
    name: 'Inventory Management',
    description: 'Track products, quantities, and supplier information',
    columns: [
      { id: 'product', name: 'Product', type: 'text', required: true },
      { id: 'sku', name: 'SKU', type: 'text' },
      { id: 'category', name: 'Category', type: 'select', options: ['Electronics', 'Clothing', 'Books', 'Food', 'Other'] },
      { id: 'quantity', name: 'Quantity', type: 'number' },
      { id: 'price', name: 'Price', type: 'number' },
      { id: 'supplier', name: 'Supplier', type: 'text' },
      { id: 'inStock', name: 'In Stock', type: 'checkbox' }
    ],
    sampleData: [
      { product: 'Laptop', sku: 'LP001', category: 'Electronics', quantity: 25, price: 999.99, supplier: 'Tech Corp', inStock: true },
      { product: 'Office Chair', sku: 'OC001', category: 'Furniture', quantity: 10, price: 299.99, supplier: 'Furniture Plus', inStock: true }
    ]
  },
  'employee records': {
    name: 'Employee Records',
    description: 'Manage employee information and status',
    columns: [
      { id: 'name', name: 'Name', type: 'person', required: true },
      { id: 'position', name: 'Position', type: 'text' },
      { id: 'department', name: 'Department', type: 'select', options: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance'] },
      { id: 'startDate', name: 'Start Date', type: 'date' },
      { id: 'salary', name: 'Salary', type: 'number' },
      { id: 'active', name: 'Active', type: 'checkbox' }
    ],
    sampleData: [
      { name: 'Alice Johnson', position: 'Senior Developer', department: 'Engineering', startDate: '2023-03-15', salary: 85000, active: true },
      { name: 'Bob Wilson', position: 'Marketing Manager', department: 'Marketing', startDate: '2023-01-10', salary: 75000, active: true }
    ]
  },
  'content calendar': {
    name: 'Content Calendar',
    description: 'Plan and track content creation and publishing',
    columns: [
      { id: 'title', name: 'Title', type: 'text', required: true },
      { id: 'type', name: 'Content Type', type: 'select', options: ['Blog Post', 'Social Media', 'Video', 'Podcast', 'Newsletter'] },
      { id: 'author', name: 'Author', type: 'person' },
      { id: 'publishDate', name: 'Publish Date', type: 'date' },
      { id: 'status', name: 'Status', type: 'select', options: ['Idea', 'Draft', 'Review', 'Approved', 'Published'] },
      { id: 'tags', name: 'Tags', type: 'multiselect', options: ['Technology', 'Business', 'Lifestyle', 'Education', 'Entertainment'] }
    ],
    sampleData: [
      { title: '10 Productivity Tips for Remote Work', type: 'Blog Post', author: 'Sarah Davis', publishDate: '2025-01-18', status: 'Draft', tags: ['Business', 'Lifestyle'] },
      { title: 'New Feature Announcement', type: 'Social Media', author: 'Mike Chen', publishDate: '2025-01-16', status: 'Approved', tags: ['Technology'] }
    ]
  }
};

export class AIService {
  static generateTableFromPrompt(prompt: string): AITable {
    const lowercasePrompt = prompt.toLowerCase();
    
    // Find best matching template
    let bestMatch: TableSuggestion | null = null;
    let bestScore = 0;
    
    for (const [key, template] of Object.entries(TABLE_TEMPLATES)) {
      const keywords = key.split(' ');
      const score = keywords.reduce((acc, keyword) => {
        return acc + (lowercasePrompt.includes(keyword) ? 1 : 0);
      }, 0);
      
      if (score > bestScore) {
        bestScore = score;
        bestMatch = template;
      }
    }
    
    // If no good match, create a generic table
    if (!bestMatch || bestScore === 0) {
      bestMatch = {
        name: 'Custom Table',
        description: 'AI-generated table based on your prompt',
        columns: [
          { id: 'name', name: 'Name', type: 'text', required: true },
          { id: 'description', name: 'Description', type: 'text' },
          { id: 'category', name: 'Category', type: 'select', options: ['Option 1', 'Option 2', 'Option 3'] },
          { id: 'date', name: 'Date', type: 'date' },
          { id: 'active', name: 'Active', type: 'checkbox' }
        ],
        sampleData: []
      };
    }
    
    const table: AITable = {
      id: `ai-table-${Date.now()}`,
      name: bestMatch.name,
      description: bestMatch.description,
      columns: bestMatch.columns,
      rows: bestMatch.sampleData.map((data, index) => ({
        id: `row-${index}`,
        data
      })),
      createdAt: new Date().toISOString(),
      aiGenerated: true,
      prompt
    };
    
    return table;
  }
  
  static getSuggestions(context: string): string[] {
    const suggestions = [
      'Create a project management table',
      'Generate an inventory tracking system',
      'Build an employee database',
      'Design a content calendar',
      'Make a budget tracking table',
      'Create a customer relationship table',
      'Generate a meeting notes template',
      'Build a habit tracker'
    ];
    
    return suggestions.filter(suggestion => 
      !context || suggestion.toLowerCase().includes(context.toLowerCase())
    ).slice(0, 4);
  }
}