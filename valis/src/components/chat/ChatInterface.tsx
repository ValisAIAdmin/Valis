'use client'

import { useState, useRef, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, StopCircle, Sparkles } from 'lucide-react'
import { useStore } from '@/store/useStore'
import { ChatMessage } from './ChatMessage'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface ChatInterfaceProps {
  projectId?: string
  onNewProject?: (message: string) => void
}

export function ChatInterface({ onNewProject }: ChatInterfaceProps) {
  const [input, setInput] = useState('')
  const [isComposing, setIsComposing] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  
  const { 
    currentProject, 
    isStreaming, 
    setIsStreaming,
    addMessage, 
    updateMessage,
    user 
  } = useStore()

  const messages = useMemo(() => currentProject?.chatHistory || [], [currentProject?.chatHistory])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return

    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: input.trim(),
      timestamp: new Date().toISOString()
    }

    // If no project exists, create one
    if (!currentProject && onNewProject) {
      onNewProject(input.trim())
      setInput('')
      return
    }

    if (!currentProject) return

    // Add user message
    addMessage(currentProject.id, userMessage)
    setInput('')
    setIsStreaming(true)

    // Create AI response message
    const aiMessageId = (Date.now() + 1).toString()
    const aiMessage = {
      id: aiMessageId,
      role: 'assistant' as const,
      content: '',
      timestamp: new Date().toISOString(),
      isStreaming: true
    }

    addMessage(currentProject.id, aiMessage)

    try {
      // Simulate AI response (replace with actual OpenRouter call)
      await simulateAIResponse(currentProject.id, aiMessageId)
    } catch (error) {
      console.error('AI response error:', error)
      updateMessage(currentProject.id, aiMessageId, 'Sorry, I encountered an error. Please try again.')
    } finally {
      setIsStreaming(false)
    }
  }

  const simulateAIResponse = async (projectId: string, messageId: string) => {
    // This is a simulation - replace with actual OpenRouter API call
    const responses = [
      "I'll help you build that! Let me analyze your requirements and create a development plan.",
      "Great idea! I'm generating the code structure for your project. This will include:",
      "Building your application now... I'm creating the frontend components and backend logic.",
      "Almost done! I'm optimizing the code and preparing the final package for download."
    ]

    const response = responses[Math.floor(Math.random() * responses.length)]
    let currentContent = ''

    // Simulate streaming
    for (let i = 0; i < response.length; i++) {
      currentContent += response[i]
      updateMessage(projectId, messageId, currentContent)
      await new Promise(resolve => setTimeout(resolve, 50))
    }

    // Add final touches
    const finalContent = `${response}\n\n**Tech Stack Recommendations:**\n- Frontend: React with TypeScript\n- Styling: Tailwind CSS\n- State Management: Zustand\n- Backend: Node.js with Express\n\n**Next Steps:**\n1. Review the generated code\n2. Download the project files\n3. Deploy to your preferred platform\n\n*Credits used: 50*`
    
    updateMessage(projectId, messageId, finalContent)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !isComposing) {
      e.preventDefault()
      handleSend()
    }
  }

  const stopGeneration = () => {
    setIsStreaming(false)
    // TODO: Implement actual stream cancellation
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-md mx-auto p-8"
            >
              <div className="w-16 h-16 rounded-full valis-gradient flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Welcome to Valis AI Builder</h2>
              <p className="text-gray-400 mb-6">
                Describe your idea and I&apos;ll help you build it into functional software.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <p>• &quot;Build a fitness tracker app with React&quot;</p>
                <p>• &quot;Create a landing page for my startup&quot;</p>
                <p>• &quot;Make a todo app with dark mode&quot;</p>
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {messages.map((message, index) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  isLast={index === messages.length - 1}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-valis-surfaceHover p-4">
        <div className="flex items-end gap-3 max-w-4xl mx-auto">
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              onCompositionStart={() => setIsComposing(true)}
              onCompositionEnd={() => setIsComposing(false)}
              placeholder={
                currentProject 
                  ? "Continue building your project..." 
                  : "Describe your idea to get started..."
              }
              className="pr-12 py-3 text-sm resize-none"
              disabled={isStreaming}
            />
            
            {isStreaming ? (
              <Button
                size="icon"
                variant="ghost"
                onClick={stopGeneration}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-red-400 hover:text-red-300"
              >
                <StopCircle className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                size="icon"
                variant="ghost"
                onClick={handleSend}
                disabled={!input.trim()}
                className={cn(
                  "absolute right-2 top-1/2 -translate-y-1/2",
                  input.trim() 
                    ? "text-valis-primary hover:text-valis-primary/80" 
                    : "text-gray-500"
                )}
              >
                <Send className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
        
        {user && (
          <div className="flex items-center justify-center mt-2">
            <span className="text-xs text-gray-500">
              {user.credits} credits remaining
            </span>
          </div>
        )}
      </div>
    </div>
  )
}