"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { X, Send, MessageCircle } from "lucide-react"
import Link from "next/link"
import { localizedPath } from "@/lib/locale"
import { useLocale } from "@/lib/locale-context"

interface Message {
  role: "user" | "assistant"
  content: string
}

export default function ChatWidget() {
  const { locale } = useLocale()
  const prompt = locale === "fr" ? "Poser une question" : "Ask a question in French"
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Bonjour! Je suis Jade, l’assistante virtuelle de RemplacementChauffeEau.ca. Je peux vous aider à préparer votre demande ou à comparer les options pour votre chauffe-eau électrique.\n\nSi votre chauffe-eau coule, appelez un service de plomberie d’urgence sans attendre.",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true)
    window.addEventListener("openChat", handleOpenChat)
    return () => window.removeEventListener("openChat", handleOpenChat)
  }, [])
  // </CHANGE>

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      })

      if (!response.ok) throw new Error("Erreur réseau")

      const data = await response.json()
      setMessages((prev) => [...prev, { role: "assistant", content: data.response }])
    } catch (error) {
      console.error("[v0] Chat error:", error)
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Désolé, une erreur est survenue. Veuillez réessayer.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label={prompt}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-cyan-600 text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-cyan-700 transition-all hover:scale-110 flex items-center gap-2"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="hidden sm:inline font-medium">{prompt}</span>
        </button>
      )}

      {/* Chat Modal */}
      {isOpen && (
        <div lang="fr-CA" className="fixed bottom-0 right-0 left-0 sm:bottom-4 sm:right-4 sm:left-auto z-50 w-full sm:max-w-md sm:mx-0">
          <div
            className="bg-white rounded-t-lg sm:rounded-lg shadow-2xl border border-slate-200 flex flex-col"
            style={{ height: "calc(100vh - 60px)", maxHeight: "600px" }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 text-white p-3 sm:p-4 rounded-t-lg flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base sm:text-lg">Jade · Assistante virtuelle</h3>
                <p className="text-xs text-white/80">Chauffe-eau électrique — Grand Montréal</p>
              </div>
              <button aria-label="Fermer le clavardage" onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div role="log" aria-label="Conversation" className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-slate-50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] sm:max-w-[80%] p-2.5 sm:p-3 rounded-lg text-sm ${
                      msg.role === "user" ? "bg-cyan-600 text-white" : "bg-white text-slate-800 border border-slate-200"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white text-slate-800 border border-slate-200 p-3 rounded-lg">
                    <div className="flex gap-1">
                      <span
                        className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      ></span>
                      <span
                        className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      ></span>
                      <span
                        className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      ></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* CTA Banner */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-t border-amber-200 p-2.5 sm:p-3">
              <Link
                href={localizedPath("/#soumission", locale)}
                lang={locale}
                className="block w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-center py-2 sm:py-2.5 rounded-lg font-bold text-xs sm:text-sm hover:from-amber-600 hover:to-orange-600 transition-all shadow-md hover:shadow-lg"
              >
                {locale === "fr"
                  ? "Comparer jusqu’à 3 soumissions gratuites (selon disponibilités)"
                  : "Compare up to 3 free quotes (availability varies)"}
              </Link>
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 sm:p-4 border-t border-slate-200 bg-white rounded-b-lg sm:rounded-none"
            >
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Posez votre question..."
                  aria-label="Votre question"
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  aria-label="Envoyer la question"
                  disabled={isLoading || !input.trim()}
                  className="bg-cyan-600 text-white p-2 sm:p-2.5 rounded-lg hover:bg-cyan-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
