'use client'

import { motion } from 'framer-motion'
import { Plus, Search, Filter, Download, Github, ExternalLink, Trash2 } from 'lucide-react'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useState } from 'react'

export function ProjectsView() {
  const { projects, setCurrentView, setCurrentProject, deleteProject } = useStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || project.status === filterStatus
    
    return matchesSearch && matchesFilter
  })

  const handleProjectClick = (project: any) => {
    setCurrentProject(project)
    setCurrentView('builder')
  }

  const handleNewProject = () => {
    setCurrentProject(null)
    setCurrentView('builder')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400'
      case 'building':
        return 'bg-yellow-500/20 text-yellow-400'
      case 'failed':
        return 'bg-red-500/20 text-red-400'
      default:
        return 'bg-gray-500/20 text-gray-400'
    }
  }

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-2xl font-bold">My Projects</h1>
            <p className="text-gray-400 mt-1">
              Manage and track your AI-generated projects
            </p>
          </div>
          
          <Button onClick={handleNewProject} className="gap-2">
            <Plus className="w-4 h-4" />
            New Project
          </Button>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-4"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-valis-surface border border-valis-surfaceHover rounded-md text-white text-sm"
          >
            <option value="all">All Status</option>
            <option value="draft">Draft</option>
            <option value="building">Building</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </motion.div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 rounded-full bg-valis-surface flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              {searchTerm || filterStatus !== 'all' ? 'No projects found' : 'No projects yet'}
            </h3>
            <p className="text-gray-400 mb-6">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'Create your first AI-powered project to get started'
              }
            </p>
            {!searchTerm && filterStatus === 'all' && (
              <Button onClick={handleNewProject} className="gap-2">
                <Plus className="w-4 h-4" />
                Create First Project
              </Button>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className="cursor-pointer hover:border-valis-primary/50 transition-all duration-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div 
                        className="flex-1 min-w-0"
                        onClick={() => handleProjectClick(project)}
                      >
                        <CardTitle className="text-base truncate">
                          {project.name}
                        </CardTitle>
                        <CardDescription className="mt-1 line-clamp-2">
                          {project.description}
                        </CardDescription>
                      </div>
                      
                      <div className="flex items-center gap-2 ml-3">
                        <div className={`px-2 py-1 rounded-full text-xs ${getStatusColor(project.status)}`}>
                          {project.status}
                        </div>
                        
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteProject(project.id)
                            }}
                            className="text-red-400 hover:text-red-300 h-6 w-6 p-0"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      {/* Tech Stack */}
                      {project.techStack.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-1 bg-valis-primary/20 text-valis-primary text-xs rounded"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 3 && (
                            <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded">
                              +{project.techStack.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                      
                      {/* Project Stats */}
                      <div className="flex items-center justify-between text-sm text-gray-400">
                        <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
                        <span>{project.creditsUsed} credits</span>
                      </div>
                      
                      {/* Actions */}
                      {project.status === 'completed' && (
                        <div className="flex items-center gap-2 pt-2 border-t border-valis-surfaceHover">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="flex-1 gap-2 text-xs"
                            onClick={(e) => {
                              e.stopPropagation()
                              // TODO: Implement preview
                            }}
                          >
                            <ExternalLink className="w-3 h-3" />
                            Preview
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="flex-1 gap-2 text-xs"
                            onClick={(e) => {
                              e.stopPropagation()
                              // TODO: Implement GitHub export
                            }}
                          >
                            <Github className="w-3 h-3" />
                            GitHub
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="flex-1 gap-2 text-xs"
                            onClick={(e) => {
                              e.stopPropagation()
                              // TODO: Implement download
                            }}
                          >
                            <Download className="w-3 h-3" />
                            Download
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}