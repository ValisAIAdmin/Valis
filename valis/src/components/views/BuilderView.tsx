'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChatInterface } from '@/components/chat/ChatInterface'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Download, Github, ExternalLink, Sparkles } from 'lucide-react'

export function BuilderView() {
  const { 
    currentProject, 
    setCurrentProject, 
    addProject, 
    updateProject,
    user 
  } = useStore()

  const handleNewProject = (initialMessage: string) => {
    const project = {
      id: Date.now().toString(),
      name: generateProjectName(initialMessage),
      description: initialMessage.slice(0, 100) + (initialMessage.length > 100 ? '...' : ''),
      type: detectProjectType(initialMessage),
      techStack: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'draft' as const,
      chatHistory: [],
      creditsUsed: 0
    }

    addProject(project)
    setCurrentProject(project)
  }

  const generateProjectName = (message: string): string => {
    const words = message.toLowerCase().split(' ')
    const keyWords = words.filter(word => 
      ['app', 'website', 'tool', 'dashboard', 'tracker', 'manager', 'builder', 'platform'].includes(word)
    )
    
    if (keyWords.length > 0) {
      return `${keyWords[0].charAt(0).toUpperCase() + keyWords[0].slice(1)} Project`
    }
    
    return `New Project ${Date.now().toString().slice(-4)}`
  }

  const detectProjectType = (message: string): 'saas' | 'landing' | 'tool' | 'other' => {
    const lowerMessage = message.toLowerCase()
    
    if (lowerMessage.includes('saas') || lowerMessage.includes('subscription') || lowerMessage.includes('dashboard')) {
      return 'saas'
    }
    if (lowerMessage.includes('landing') || lowerMessage.includes('marketing') || lowerMessage.includes('startup')) {
      return 'landing'
    }
    if (lowerMessage.includes('tool') || lowerMessage.includes('calculator') || lowerMessage.includes('converter')) {
      return 'tool'
    }
    
    return 'other'
  }

  const handleDownload = () => {
    // TODO: Implement download functionality
    console.log('Download project:', currentProject?.id)
  }

  const handleGithubExport = () => {
    // TODO: Implement GitHub export
    console.log('Export to GitHub:', currentProject?.id)
  }

  const handlePreview = () => {
    // TODO: Implement preview functionality
    console.log('Preview project:', currentProject?.id)
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-valis-surfaceHover p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg valis-gradient flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">
                {currentProject ? currentProject.name : 'AI Builder'}
              </h1>
              {currentProject && (
                <p className="text-sm text-gray-400">
                  {currentProject.description}
                </p>
              )}
            </div>
          </div>

          {currentProject && currentProject.status === 'completed' && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePreview}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleGithubExport}
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleDownload}
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Chat Interface */}
        <div className="flex-1">
          <ChatInterface
            projectId={currentProject?.id}
            onNewProject={handleNewProject}
          />
        </div>

        {/* Project Info Sidebar */}
        {currentProject && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-80 border-l border-valis-surfaceHover p-4 space-y-4"
          >
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Project Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <span className="text-sm text-gray-400">Status</span>
                  <div className={`mt-1 px-2 py-1 rounded-full text-xs inline-block ${
                    currentProject.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                    currentProject.status === 'building' ? 'bg-yellow-500/20 text-yellow-400' :
                    currentProject.status === 'failed' ? 'bg-red-500/20 text-red-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {currentProject.status}
                  </div>
                </div>
                
                <div>
                  <span className="text-sm text-gray-400">Type</span>
                  <p className="text-sm text-white capitalize mt-1">
                    {currentProject.type}
                  </p>
                </div>
                
                <div>
                  <span className="text-sm text-gray-400">Credits Used</span>
                  <p className="text-sm text-white mt-1">
                    {currentProject.creditsUsed}
                  </p>
                </div>
                
                <div>
                  <span className="text-sm text-gray-400">Created</span>
                  <p className="text-sm text-white mt-1">
                    {new Date(currentProject.createdAt).toLocaleDateString()}
                  </p>
                </div>
                
                {currentProject.techStack.length > 0 && (
                  <div>
                    <span className="text-sm text-gray-400">Tech Stack</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {currentProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-valis-primary/20 text-valis-primary text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {currentProject.status === 'building' && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Build Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Analyzing requirements</span>
                      <span className="text-green-400">✓</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Generating code</span>
                      <div className="loading-dots scale-50">
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Testing & optimization</span>
                      <span>⏳</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Package preparation</span>
                      <span>⏳</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {user && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Credits</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-valis-secondary">
                      {user.credits.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400 mt-1">
                      Credits remaining
                    </div>
                    {user.credits < 100 && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-3 w-full"
                        onClick={() => {/* TODO: Navigate to store */}}
                      >
                        Buy More Credits
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}