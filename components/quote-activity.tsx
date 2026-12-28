"use client"

import { useEffect } from "react"

function send(token: string, action: string) {
  void fetch("/api/quote-event", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, action }),
    keepalive: true,
  }).catch(() => {})
}

export function QuoteActivity({ token }: { token: string }) {
  useEffect(() => {
    const form = document.querySelector("form")
    const onFocus = (event: FocusEvent) => {
      const target = event.target
      if (!(target instanceof HTMLElement)) return
      if (!target.closest("fieldset")) return
      send(token, "address_started")
      form?.removeEventListener("focusin", onFocus)
    }
    const onSubmit = () => send(token, "accept_clicked")
    const onContact = (event: MouseEvent) => {
      const target = event.target
      if (target instanceof HTMLElement && target.closest('a[href^="mailto:"]')) {
        send(token, "contact_clicked")
      }
    }
    form?.addEventListener("focusin", onFocus)
    form?.addEventListener("submit", onSubmit)
    document.addEventListener("click", onContact)
    return () => {
      form?.removeEventListener("focusin", onFocus)
      form?.removeEventListener("submit", onSubmit)
      document.removeEventListener("click", onContact)
    }
  }, [token])

  return null
}
