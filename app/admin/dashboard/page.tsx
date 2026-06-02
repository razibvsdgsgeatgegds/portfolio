import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MRLogo } from "@/components/mr-logo"
import { requireAuth, logout } from "@/lib/auth"
import { Database, Layout, LogOut, Plus } from "lucide-react"

export default function DashboardPage() {
  requireAuth() // Make sure this works as intended on client

  return (
    <div className="container mx-auto p-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <MRLogo className="text-3xl" />
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        </div>
        <form
          action={async () => {
            "use server"
            await logout()
            // optionally redirect here after logout
          }}
        >
          <Button variant="outline" className="flex items-center gap-2" type="submit">
            <LogOut size={16} />
            Logout
          </Button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layout className="h-5 w-5 text-primary" />
              Skills Management
            </CardTitle>
            <CardDescription>Manage your skills and technologies</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p>Edit your skills, add new technologies, or remove outdated ones.</p>
            <div className="flex gap-2">
              <Button asChild className="bg-primary">
                <Link href="/admin/skills">Manage Skills</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-primary" />
              Projects Management
            </CardTitle>
            <CardDescription>Manage your portfolio projects</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p>Add new projects, edit existing ones, or remove old projects from your portfolio.</p>
            <div className="flex gap-2">
              <Button asChild className="bg-primary">
                <Link href="/admin/projects">Manage Projects</Link>
              </Button>
              <Button asChild variant="outline" className="border-primary text-primary">
                <Link href="/admin/projects/new" className="flex items-center gap-1">
                  <Plus size={16} />
                  Add New
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 text-center">
        <Button asChild variant="link">
          <Link href="/">Return to Portfolio</Link>
        </Button>
      </div>
    </div>
  )
}
