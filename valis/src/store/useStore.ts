import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  email: string
  name: string
  credits: number
  subscription?: 'free' | 'beginner' | 'advanced' | 'expert'
  referralCode: string
  referredBy?: string
}

export interface Project {
  id: string
  name: string
  description: string
  type: 'saas' | 'landing' | 'tool' | 'other'
  techStack: string[]
  createdAt: string
  updatedAt: string
  status: 'draft' | 'building' | 'completed' | 'failed'
  chatHistory: ChatMessage[]
  creditsUsed: number
  downloadUrl?: string
  githubUrl?: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string
  isStreaming?: boolean
}

export interface PromptTemplate {
  id: string
  title: string
  description: string
  category: 'startup' | 'portfolio' | 'ai-tool' | 'ecommerce' | 'other'
  prompt: string
  tags: string[]
  featured: boolean
}

interface AppState {
  // User state
  user: User | null
  setUser: (user: User | null) => void
  updateCredits: (credits: number) => void
  
  // Projects state
  projects: Project[]
  currentProject: Project | null
  setCurrentProject: (project: Project | null) => void
  addProject: (project: Project) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  deleteProject: (id: string) => void
  
  // Chat state
  isStreaming: boolean
  setIsStreaming: (streaming: boolean) => void
  addMessage: (projectId: string, message: ChatMessage) => void
  updateMessage: (projectId: string, messageId: string, content: string) => void
  
  // UI state
  sidebarCollapsed: boolean
  setSidebarCollapsed: (collapsed: boolean) => void
  currentView: 'home' | 'projects' | 'builder' | 'referrals' | 'store' | 'settings'
  setCurrentView: (view: AppState['currentView']) => void
  
  // Prompt templates
  promptTemplates: PromptTemplate[]
  setPromptTemplates: (templates: PromptTemplate[]) => void
  favoriteTemplates: string[]
  toggleFavoriteTemplate: (templateId: string) => void
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // User state
      user: null,
      setUser: (user) => set({ user }),
      updateCredits: (credits) => 
        set((state) => ({
          user: state.user ? { ...state.user, credits } : null
        })),
      
      // Projects state
      projects: [],
      currentProject: null,
      setCurrentProject: (project) => set({ currentProject: project }),
      addProject: (project) =>
        set((state) => ({
          projects: [project, ...state.projects]
        })),
      updateProject: (id, updates) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
          currentProject:
            state.currentProject?.id === id
              ? { ...state.currentProject, ...updates }
              : state.currentProject
        })),
      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
          currentProject:
            state.currentProject?.id === id ? null : state.currentProject
        })),
      
      // Chat state
      isStreaming: false,
      setIsStreaming: (streaming) => set({ isStreaming: streaming }),
      addMessage: (projectId, message) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? { ...p, chatHistory: [...p.chatHistory, message] }
              : p
          ),
          currentProject:
            state.currentProject?.id === projectId
              ? {
                  ...state.currentProject,
                  chatHistory: [...state.currentProject.chatHistory, message]
                }
              : state.currentProject
        })),
      updateMessage: (projectId, messageId, content) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  chatHistory: p.chatHistory.map((m) =>
                    m.id === messageId ? { ...m, content, isStreaming: false } : m
                  )
                }
              : p
          ),
          currentProject:
            state.currentProject?.id === projectId
              ? {
                  ...state.currentProject,
                  chatHistory: state.currentProject.chatHistory.map((m) =>
                    m.id === messageId ? { ...m, content, isStreaming: false } : m
                  )
                }
              : state.currentProject
        })),
      
      // UI state
      sidebarCollapsed: false,
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      currentView: 'home',
      setCurrentView: (view) => set({ currentView: view }),
      
      // Prompt templates
      promptTemplates: [],
      setPromptTemplates: (templates) => set({ promptTemplates: templates }),
      favoriteTemplates: [],
      toggleFavoriteTemplate: (templateId) =>
        set((state) => ({
          favoriteTemplates: state.favoriteTemplates.includes(templateId)
            ? state.favoriteTemplates.filter((id) => id !== templateId)
            : [...state.favoriteTemplates, templateId]
        }))
    }),
    {
      name: 'valis-store',
      partialize: (state) => ({
        user: state.user,
        projects: state.projects,
        sidebarCollapsed: state.sidebarCollapsed,
        favoriteTemplates: state.favoriteTemplates
      })
    }
  )
)