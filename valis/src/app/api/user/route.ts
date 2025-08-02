import { auth, currentUser } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const { userId } = auth()
    
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    // Get user from database
    let user = await db.user.findUnique({
      where: { clerkId: userId },
      include: {
        projects: {
          orderBy: { createdAt: "desc" }
        },
        referrals: true
      }
    })

    // If user doesn't exist, create them
    if (!user) {
      const clerkUser = await currentUser()
      
      if (!clerkUser) {
        return new NextResponse("User not found", { status: 404 })
      }

      user = await db.user.create({
        data: {
          clerkId: userId,
          email: clerkUser.emailAddresses[0]?.emailAddress || "",
          credits: 1500 // Default credits
        },
        include: {
          projects: true,
          referrals: true
        }
      })
    }

    return NextResponse.json(user)

  } catch (error) {
    console.error("User API error:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}

export async function PATCH(req: Request) {
  try {
    const { userId } = auth()
    
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const { credits } = await req.json()

    const user = await db.user.update({
      where: { clerkId: userId },
      data: { credits }
    })

    return NextResponse.json(user)

  } catch (error) {
    console.error("User update error:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}