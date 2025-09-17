import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Plus, Clock, Users, Code, Palette, X } from 'lucide-react';
import { FormTemplate, FormQuestion } from '../types/FormTypes';

interface FormTemplateSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (template: FormTemplate) => void;
  onCreateFromScratch: () => void;
}

export function FormTemplateSelector({ isOpen, onClose, onSelectTemplate, onCreateFromScratch }: FormTemplateSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'hackathon' | 'workshop' | 'conference' | 'custom'>('all');

  // Mock templates - in a real app, these would come from an API
  const mockTemplates: FormTemplate[] = [
    {
      id: '1',
      name: 'Standard Hackathon Application',
      description: 'Complete application form for hackathon participants',
      category: 'hackathon',
      createdAt: '2025-01-15T10:00:00Z',
      questions: [
        {
          id: '1',
          type: 'short-text',
          question: 'What\'s your GitHub username?',
          required: true
        },
        {
          id: '2',
          type: 'multiple-choice',
          question: 'What\'s your primary role?',
          required: true,
          options: ['Developer', 'Designer', 'Product Manager', 'Other']
        },
        {
          id: '3',
          type: 'short-text',
          question: 'Provide your portfolio/LinkedIn URL',
          required: false,
          conditionalLogic: {
            dependsOn: '2',
            showWhen: 'Designer'
          }
        },
        {
          id: '4',
          type: 'paragraph',
          question: 'Describe your experience with blockchain technology',
          required: true
        }
      ]
    },
    {
      id: '2',
      name: 'Workshop Registration',
      description: 'Simple form for workshop attendees',
      category: 'workshop',
      createdAt: '2025-01-10T14:30:00Z',
      questions: [
        {
          id: '1',
          type: 'multiple-choice',
          question: 'What\'s your experience level?',
          required: true,
          options: ['Beginner', 'Intermediate', 'Advanced']
        },
        {
          id: '2',
          type: 'checkboxes',
          question: 'Which topics interest you most?',
          required: true,
          options: ['Smart Contracts', 'DeFi', 'NFTs', 'DAOs']
        },
        {
          id: '3',
          type: 'paragraph',
          question: 'What do you hope to learn from this workshop?',
          required: true
        }
      ]
    },
    {
      id: '3',
      name: 'Conference Speaker Application',
      description: 'Comprehensive form for conference speakers',
      category: 'conference',
      createdAt: '2025-01-05T09:15:00Z',
      questions: [
        {
          id: '1',
          type: 'short-text',
          question: 'Proposed talk title',
          required: true
        },
        {
          id: '2',
          type: 'paragraph',
          question: 'Talk abstract (max 300 words)',
          required: true
        },
        {
          id: '3',
          type: 'file-upload',
          question: 'Upload your speaker bio and headshot',
          required: true
        },
        {
          id: '4',
          type: 'multiple-choice',
          question: 'Talk duration preference',
          required: true,
          options: ['15 minutes', '30 minutes', '45 minutes', '60 minutes']
        }
      ]
    }
  ];

  const filteredTemplates = selectedCategory === 'all' 
    ? mockTemplates 
    : mockTemplates.filter(template => template.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'hackathon': return Code;
      case 'workshop': return Users;
      case 'conference': return FileText;
      default: return Plus;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'hackathon': return 'text-green-400 bg-green-400/10 border-green-400/30';
      case 'workshop': return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
      case 'conference': return 'text-purple-400 bg-purple-400/10 border-purple-400/30';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="glass rounded-3xl border border-white/20 w-full max-w-4xl max-h-[80vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-8 border-b border-white/10">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Choose Form Template</h2>
              <p className="text-gray-400">Start with a template or create from scratch</p>
            </div>
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              <X size={24} />
            </motion.button>
          </div>

          <div className="p-8">
            {/* Category Filter */}
            <div className="flex space-x-2 mb-8 overflow-x-auto">
              {['all', 'hackathon', 'workshop', 'conference', 'custom'].map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category as any)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-neon-blue text-white'
                      : 'glass text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </motion.button>
              ))}
            </div>

            {/* Create from Scratch Option */}
            <motion.div
              whileHover={{ scale: 1.02, y: -2 }}
              className="glass rounded-2xl p-6 border border-white/10 hover:border-neon-blue/50 transition-all duration-300 cursor-pointer mb-6"
              onClick={onCreateFromScratch}
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl flex items-center justify-center">
                  <Plus size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Create from Scratch</h3>
                  <p className="text-gray-400 text-sm">Build a completely custom application form</p>
                </div>
              </div>
            </motion.div>

            {/* Templates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-96 overflow-y-auto">
              {filteredTemplates.map((template, index) => {
                const CategoryIcon = getCategoryIcon(template.category);
                return (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="glass rounded-2xl p-6 border border-white/10 hover:border-neon-blue/50 transition-all duration-300 cursor-pointer"
                    onClick={() => onSelectTemplate(template)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 glass-dark rounded-lg flex items-center justify-center">
                          <CategoryIcon size={20} className="text-neon-blue" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white">{template.name}</h3>
                          <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getCategoryColor(template.category)}`}>
                            {template.category}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                      {template.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <div className="flex items-center space-x-1">
                        <FileText size={12} />
                        <span>{template.questions.length} questions</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={12} />
                        <span>{new Date(template.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {filteredTemplates.length === 0 && (
              <div className="text-center py-12">
                <FileText size={48} className="text-gray-400 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold text-white mb-2">No templates found</h3>
                <p className="text-gray-400">Try selecting a different category or create from scratch</p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}