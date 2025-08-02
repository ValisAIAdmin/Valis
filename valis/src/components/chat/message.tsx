"use client"

import { motion } from "framer-motion"
import ReactMarkdown from "react-markdown"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism"
import { Copy, Check, User, Bot } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  createdAt: Date
}

interface MessageProps {
  message: Message
  isStreaming?: boolean
}

export function ChatMessage({ message, isStreaming }: MessageProps) {
  const [copied, setCopied] = useState(false)
  const isUser = message.role === "user"

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "flex gap-4 p-6 group",
        isUser ? "bg-background" : "bg-surface/50"
      )}
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center",
          isUser ? "bg-primary" : "manus-gradient"
        )}>
          {isUser ? (
            <User className="w-4 h-4 text-primary-foreground" />
          ) : (
            <Bot className="w-4 h-4 text-white" />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-semibold text-foreground">
            {isUser ? "You" : "Valis"}
          </span>
          <span className="text-xs text-muted-foreground">
            {message.createdAt.toLocaleTimeString()}
          </span>
        </div>
        
        <div className={cn(
          "prose prose-invert prose-sm max-w-none",
          isStreaming && "message-streaming"
        )}>
          {isUser ? (
            <p className="text-foreground leading-relaxed">{message.content}</p>
          ) : (
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || "")
                  const codeContent = String(children).replace(/\n$/, "")
                  
                  return !inline && match ? (
                    <div className="relative group/code">
                      <SyntaxHighlighter
                        style={vscDarkPlus}
                        language={match[1]}
                        PreTag="div"
                        className="rounded-lg !bg-background border border-border"
                        {...props}
                      >
                        {codeContent}
                      </SyntaxHighlighter>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="absolute top-2 right-2 opacity-0 group-hover/code:opacity-100 transition-opacity"
                        onClick={() => copyToClipboard(codeContent)}
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  ) : (
                    <code className="bg-surface px-2 py-1 rounded text-secondary font-mono text-sm" {...props}>
                      {children}
                    </code>
                  )
                },
                p: ({ children }) => (
                  <p className="text-foreground leading-relaxed mb-4 last:mb-0">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="text-foreground space-y-1 ml-4 list-disc mb-4">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="text-foreground space-y-1 ml-4 list-decimal mb-4">{children}</ol>
                ),
                h1: ({ children }) => (
                  <h1 className="text-xl font-semibold mb-4 text-foreground">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-lg font-semibold mb-3 text-foreground">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-base font-semibold mb-2 text-foreground">{children}</h3>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground mb-4">
                    {children}
                  </blockquote>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          )}
        </div>

        {/* Copy button for AI messages */}
        {!isUser && !isStreaming && (
          <Button
            size="sm"
            variant="ghost"
            className="opacity-0 group-hover:opacity-100 transition-opacity mt-2"
            onClick={() => copyToClipboard(message.content)}
          >
            {copied ? (
              <Check className="w-3 h-3 text-green-400 mr-1" />
            ) : (
              <Copy className="w-3 h-3 mr-1" />
            )}
            {copied ? "Copied!" : "Copy"}
          </Button>
        )}
      </div>
    </motion.div>
  )
}