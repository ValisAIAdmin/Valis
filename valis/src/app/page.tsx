'use client'

import { useEffect } from 'react'
import { Layout } from '@/components/layout/Layout'
import { HomeView } from '@/components/views/HomeView'
import { BuilderView } from '@/components/views/BuilderView'
import { ProjectsView } from '@/components/views/ProjectsView'
import { PromptLibrary } from '@/components/views/PromptLibrary'
import { useStore } from '@/store/useStore'

// Mock user data for development
const mockUser = {
  id: '1',
  email: 'demo@valis.ai',
  name: 'Demo User',
  credits: 1500,
  subscription: 'free' as const,
  referralCode: 'DEMO123'
}

export default function Home() {
  const { currentView, setUser, user } = useStore()

  // Initialize mock user for development
  useEffect(() => {
    if (!user) {
      setUser(mockUser)
    }
  }, [user, setUser])

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />
      case 'builder':
        return <BuilderView />
      case 'projects':
        return <ProjectsView />
      case 'referrals':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Referrals System</h1>
            <div className="space-y-4">
              <p className="text-gray-400">Invite friends and earn 500 credits for each successful signup!</p>
              <div className="bg-valis-surface p-4 rounded-lg">
                <p className="text-sm text-gray-400 mb-2">Your referral code:</p>
                <code className="bg-valis-background px-3 py-2 rounded text-valis-secondary">
                  {user?.referralCode || 'DEMO123'}
                </code>
              </div>
              <p className="text-sm text-gray-500">Full referrals system coming soon...</p>
            </div>
          </div>
        )
      case 'store':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Credit Store</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-valis-surface p-6 rounded-lg border border-valis-surfaceHover">
                <h3 className="text-lg font-semibold mb-2">Beginner</h3>
                <p className="text-2xl font-bold text-valis-primary mb-2">$24.99/mo</p>
                <p className="text-sm text-gray-400 mb-4">+10% credits bonus</p>
                <ul className="text-sm space-y-1 text-gray-300">
                  <li>• 5,000 credits/month</li>
                  <li>• Priority support</li>
                  <li>• Advanced templates</li>
                </ul>
              </div>
              <div className="bg-valis-surface p-6 rounded-lg border border-valis-primary">
                <h3 className="text-lg font-semibold mb-2">Advanced</h3>
                <p className="text-2xl font-bold text-valis-primary mb-2">$49.99/mo</p>
                <p className="text-sm text-gray-400 mb-4">+10% credits bonus</p>
                <ul className="text-sm space-y-1 text-gray-300">
                  <li>• 12,000 credits/month</li>
                  <li>• Priority support</li>
                  <li>• All templates</li>
                  <li>• GitHub integration</li>
                </ul>
              </div>
              <div className="bg-valis-surface p-6 rounded-lg border border-valis-surfaceHover">
                <h3 className="text-lg font-semibold mb-2">Expert</h3>
                <p className="text-2xl font-bold text-valis-primary mb-2">$99.99/mo</p>
                <p className="text-sm text-gray-400 mb-4">+10% credits bonus</p>
                <ul className="text-sm space-y-1 text-gray-300">
                  <li>• 30,000 credits/month</li>
                  <li>• Priority support</li>
                  <li>• All features</li>
                  <li>• Custom templates</li>
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-6">Full Stripe integration coming soon...</p>
          </div>
        )
      case 'settings':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Settings</h1>
            <div className="space-y-6 max-w-2xl">
              <div className="bg-valis-surface p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Profile</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-400">Name:</span> {user?.name}</p>
                  <p><span className="text-gray-400">Email:</span> {user?.email}</p>
                  <p><span className="text-gray-400">Plan:</span> {user?.subscription || 'Free'}</p>
                </div>
              </div>
              <div className="bg-valis-surface p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Preferences</h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>• Theme: Dark Mode</p>
                  <p>• Language: English</p>
                  <p>• Notifications: Enabled</p>
                </div>
              </div>
              <p className="text-sm text-gray-500">Full settings panel coming soon...</p>
            </div>
          </div>
        )
      default:
        return <HomeView />
    }
  }

  return (
    <Layout>
      {renderCurrentView()}
    </Layout>
  )
}
