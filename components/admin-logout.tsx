"use client"

export function AdminLogout() {
  return (
    <button
      type="button"
      className="text-sm font-semibold text-cyan-800 underline"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" })
        window.location.reload()
      }}
    >
      Sortir
    </button>
  )
}
