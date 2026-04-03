"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { signOut } from "@/lib/auth/auth-action"  // ← your existing action

export function LogoutButton() {
  const [isPending, setIsPending] = useState(false)

  async function handleLogout() {
    setIsPending(true)
    await signOut()
  }

  return (
    <Button
      variant="outline"
      disabled={isPending}
      onClick={handleLogout}
    >
      {isPending ? "Signing out…" : "Sign out"}
    </Button>
  )
}