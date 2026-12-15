import { NextResponse } from "next/server"
import { generateResponse } from "@/lib/chat-answers"

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message invalide" }, { status: 400 })
    }

    const response = generateResponse(message)

    return NextResponse.json({ response })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}