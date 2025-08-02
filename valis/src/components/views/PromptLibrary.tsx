'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Heart, Star, Zap, Sparkles } from 'lucide-react'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const promptTemplates = [
  {
    id: '1',
    title: 'SaaS Dashboard',
    description: 'Build a complete SaaS dashboard with user management, analytics, and billing',
    category: 'startup',
    prompt: 'Create a modern SaaS dashboard application with user authentication, subscription management, analytics charts, and a clean admin interface. Include features like user roles, billing integration, and responsive design.',
    tags: ['dashboard', 'saas', 'analytics', 'billing'],
    featured: true
  },
  {
    id: '2',
    title: 'E-commerce Store',
    description: 'Complete online store with shopping cart, payments, and inventory management',
    category: 'ecommerce',
    prompt: 'Build a full-featured e-commerce website with product catalog, shopping cart, secure checkout, payment processing, order management, and admin dashboard for inventory control.',
    tags: ['ecommerce', 'shopping', 'payments', 'inventory'],
    featured: true
  },
  {
    id: '3',
    title: 'Portfolio Website',
    description: 'Professional portfolio website with project showcase and contact form',
    category: 'portfolio',
    prompt: 'Create a stunning portfolio website with project showcase, about section, skills display, testimonials, blog, and contact form. Make it responsive and optimized for performance.',
    tags: ['portfolio', 'showcase', 'responsive', 'contact'],
    featured: false
  },
  {
    id: '4',
    title: 'AI Chat Bot',
    description: 'Intelligent chatbot with natural language processing and custom responses',
    category: 'ai-tool',
    prompt: 'Build an AI-powered chatbot with natural language processing, custom knowledge base, conversation memory, and integration capabilities for websites or messaging platforms.',
    tags: ['ai', 'chatbot', 'nlp', 'integration'],
    featured: true
  },
  {
    id: '5',
    title: 'Task Management App',
    description: 'Collaborative task manager with teams, projects, and deadline tracking',
    category: 'other',
    prompt: 'Create a comprehensive task management application with team collaboration, project organization, deadline tracking, file attachments, and progress visualization.',
    tags: ['tasks', 'collaboration', 'projects', 'tracking'],
    featured: false
  },
  {
    id: '6',
    title: 'Landing Page',
    description: 'High-converting landing page with lead capture and analytics',
    category: 'startup',
    prompt: 'Design a high-converting landing page with compelling hero section, feature highlights, testimonials, pricing, FAQ, and lead capture form with email integration.',
    tags: ['landing', 'conversion', 'leads', 'marketing'],
    featured: false
  }
]

const categories = [
  { id: 'all', label: 'All Templates', icon: Sparkles },
  { id: 'startup', label: 'Startup', icon: Zap },
  { id: 'portfolio', label: 'Portfolio', icon: Star },
  { id: 'ai-tool', label: 'AI Tools', icon: Sparkles },
  { id: 'ecommerce', label: 'E-commerce', icon: Heart },
  { id: 'other', label: 'Other', icon: Zap }
]

interface PromptLibraryProps {
  onSelectPrompt?: (prompt: string) => void
}

export function PromptLibrary({ onSelectPrompt }: PromptLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { favoriteTemplates, toggleFavoriteTemplate, setCurrentView } = useStore()

  const filteredTemplates = promptTemplates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const handleUseTemplate = (template: any) => {
    if (onSelectPrompt) {
      onSelectPrompt(template.prompt)
    } else {
      // Navigate to builder with the prompt
      setCurrentView('builder')
      // TODO: Pre-fill the chat input with the prompt
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Prompt Library</h2>
        <p className="text-gray-400">
          Get started quickly with our curated collection of project templates
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search templates..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => {
          const Icon = category.icon
          const isActive = selectedCategory === category.id
          
          return (
            <Button
              key={category.id}
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="gap-2"
            >
              <Icon className="w-4 h-4" />
              {category.label}
            </Button>
          )
        })}
      </div>

      {/* Featured Templates */}
      {selectedCategory === 'all' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h3 className="text-lg font-semibold">Featured Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {promptTemplates.filter(t => t.featured).map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="cursor-pointer hover:border-valis-primary/50 transition-colors relative">
                  <div className="absolute top-3 right-3">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavoriteTemplate(template.id)
                      }}
                      className="h-8 w-8 p-0"
                    >
                      <Heart 
                        className={`w-4 h-4 ${
                          favoriteTemplates.includes(template.id) 
                            ? 'fill-red-500 text-red-500' 
                            : 'text-gray-400'
                        }`} 
                      />
                    </Button>
                  </div>
                  
                  <CardHeader className="pr-12">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <CardTitle className="text-base">{template.title}</CardTitle>
                    </div>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1">
                        {template.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-valis-primary/20 text-valis-primary text-xs rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <Button
                        onClick={() => handleUseTemplate(template)}
                        className="w-full gap-2"
                        size="sm"
                      >
                        <Zap className="w-4 h-4" />
                        Use Template
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* All Templates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <h3 className="text-lg font-semibold">
          {selectedCategory === 'all' ? 'All Templates' : categories.find(c => c.id === selectedCategory)?.label}
        </h3>
        
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400">No templates found matching your criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="cursor-pointer hover:border-valis-primary/50 transition-colors relative h-full">
                  <div className="absolute top-3 right-3">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavoriteTemplate(template.id)
                      }}
                      className="h-8 w-8 p-0"
                    >
                      <Heart 
                        className={`w-4 h-4 ${
                          favoriteTemplates.includes(template.id) 
                            ? 'fill-red-500 text-red-500' 
                            : 'text-gray-400'
                        }`} 
                      />
                    </Button>
                  </div>
                  
                  <CardHeader className="pr-12 pb-3">
                    <CardTitle className="text-base">{template.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {template.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="pt-0 flex flex-col justify-between flex-1">
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1">
                        {template.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-valis-primary/20 text-valis-primary text-xs rounded"
                          >
                            {tag}
                          </span>
                        ))}
                        {template.tags.length > 3 && (
                          <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded">
                            +{template.tags.length - 3}
                          </span>
                        )}
                      </div>
                      
                      <Button
                        onClick={() => handleUseTemplate(template)}
                        className="w-full gap-2"
                        size="sm"
                        variant="outline"
                      >
                        <Zap className="w-4 h-4" />
                        Use Template
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}