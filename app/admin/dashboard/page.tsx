import { LogoutButton } from "@/components/logout-button"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"


export default async function SocialDashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) redirect("/login")

  return (
    <main>
      <div className="flex items-center justify-between p-4">
        <h1>Welcome, {session.user.name}</h1>
        <LogoutButton />
      </div>
    </main>
  )
}