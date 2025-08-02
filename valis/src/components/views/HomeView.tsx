'use client'

import { motion } from 'framer-motion'
import { Sparkles, Zap, FolderOpen, Users, ArrowRight } from 'lucide-react'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCredits } from '@/lib/utils'

const quickActions = [
  {
    id: 'new-project',
    title: 'Start Building',
    description: 'Create a new project with AI assistance',
    icon: Zap,
    color: 'valis-primary',
    action: 'builder'
  },
  {
    id: 'view-projects',
    title: 'My Projects',
    description: 'View and manage your existing projects',
    icon: FolderOpen,
    color: 'valis-secondary',
    action: 'projects'
  },
  {
    id: 'invite-friends',
    title: 'Invite Friends',
    description: 'Earn 500 credits for each referral',
    icon: Users,
    color: 'green-500',
    action: 'referrals'
  }
]

const recentUpdates = [
  {
    title: 'New AI Models Available',
    description: 'We\'ve added support for Claude 3.5 Sonnet and GPT-4 Turbo',
    time: '2 hours ago'
  },
  {
    title: 'Faster Code Generation',
    description: 'Build times reduced by 40% with our new optimization engine',
    time: '1 day ago'
  },
  {
    title: 'GitHub Integration',
    description: 'Deploy directly to GitHub with one click',
    time: '3 days ago'
  }
]

export function HomeView() {
  const { user, setCurrentView, projects } = useStore()

  const handleQuickAction = (action: string) => {
    setCurrentView(action as any)
  }

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full valis-gradient flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold">
              Welcome to <span className="valis-gradient bg-clip-text text-transparent">Valis</span>
            </h1>
          </div>
          
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transform your ideas into functional software with the power of AI. 
            Build websites, tools, and SaaS applications in minutes, not hours.
          </p>

          {user && (
            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-400">Credits:</span>
                <span className="text-valis-secondary font-semibold">
                  {formatCredits(user.credits)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400">Projects:</span>
                <span className="text-white font-semibold">{projects.length}</span>
              </div>
              {user.subscription && (
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Plan:</span>
                  <span className="text-valis-primary font-semibold capitalize">
                    {user.subscription}
                  </span>
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <motion.div
                  key={action.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card 
                    className="cursor-pointer hover:border-valis-primary/50 transition-colors"
                    onClick={() => handleQuickAction(action.action)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-${action.color}/20 flex items-center justify-center`}>
                          <Icon className={`w-5 h-5 text-${action.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-base">{action.title}</CardTitle>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardDescription>{action.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Recent Projects */}
        {projects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Recent Projects</h2>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setCurrentView('projects')}
              >
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.slice(0, 3).map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Card className="hover:border-valis-primary/50 transition-colors cursor-pointer">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base">{project.name}</CardTitle>
                          <CardDescription className="mt-1">
                            {project.description}
                          </CardDescription>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs ${
                          project.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                          project.status === 'building' ? 'bg-yellow-500/20 text-yellow-400' :
                          project.status === 'failed' ? 'bg-red-500/20 text-red-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {project.status}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between text-sm text-gray-400">
                        <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
                        <span>{project.creditsUsed} credits</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Recent Updates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl font-semibold mb-4">What's New</h2>
          <div className="space-y-3">
            {recentUpdates.map((update, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="font-medium text-white">{update.title}</h3>
                        <p className="text-sm text-gray-400">{update.description}</p>
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                        {update.time}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}