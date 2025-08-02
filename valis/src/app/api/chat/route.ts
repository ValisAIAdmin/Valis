import { auth } from "@clerk/nextjs/server"
import { NextRequest, NextResponse } from "next/server"
import { openrouter, Message } from "@/lib/openrouter"
import { db } from "@/lib/db"

export async function POST(req: NextRequest) {
  try {
    const { userId } = auth()
    
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const { messages, projectId } = await req.json()

    if (!messages || !Array.isArray(messages)) {
      return new NextResponse("Messages are required", { status: 400 })
    }

    // Get user from database
    const user = await db.user.findUnique({
      where: { clerkId: userId }
    })

    if (!user) {
      return new NextResponse("User not found", { status: 404 })
    }

    // Check if user has enough credits (assuming 1 credit per message)
    if (user.credits < 1) {
      return new NextResponse("Insufficient credits", { status: 402 })
    }

    // System message for the AI
    const systemMessage: Message = {
      role: "system",
      content: `You are Valis, an AI assistant that helps users build software applications. You are knowledgeable about web development, mobile apps, and various programming languages. Provide helpful, detailed responses and code examples when appropriate. Be concise but thorough.`
    }

    // Prepare messages for OpenRouter
    const openRouterMessages: Message[] = [
      systemMessage,
      ...messages.map((msg: any) => ({
        role: msg.role,
        content: msg.content
      }))
    ]

    // Create a readable stream
    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder()

        try {
          await openrouter.streamCompletion(
            openRouterMessages,
            "openai/gpt-3.5-turbo",
            (chunk: string) => {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content: chunk })}\n\n`))
            }
          )

          // Deduct credit after successful completion
          await db.user.update({
            where: { clerkId: userId },
            data: { credits: user.credits - 1 }
          })

          // Update project if provided
          if (projectId) {
            const fullResponse = messages[messages.length - 1]?.content || ""
            const newMessage = {
              id: Date.now().toString(),
              role: "assistant",
              content: fullResponse,
              createdAt: new Date()
            }

            await db.project.update({
              where: { id: projectId, userId: user.id },
              data: {
                messages: {
                  push: newMessage
                }
              }
            })
          }

          controller.enqueue(encoder.encode("data: [DONE]\n\n"))
        } catch (error) {
          console.error("OpenRouter streaming error:", error)
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: "Failed to generate response" })}\n\n`))
        } finally {
          controller.close()
        }
      }
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    })

  } catch (error) {
    console.error("Chat API error:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}