'use client'

import { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { useStore } from '@/store/useStore'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { sidebarCollapsed } = useStore()

  return (
    <div className="flex h-screen bg-valis-background text-white overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        {children}
      </main>
    </div>
  )
}