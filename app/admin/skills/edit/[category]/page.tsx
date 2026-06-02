"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "@/hooks/use-toast"
import { ArrowLeft, Plus, X } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface EditSkillPageProps {
  params: {
    category: string
  }
}

export default function EditSkillPage({ params }: EditSkillPageProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [category, setCategory] = useState("")
  const [originalCategory, setOriginalCategory] = useState("")
  const [icon, setIcon] = useState("Layout")
  const [technology, setTechnology] = useState("")
  const [technologies, setTechnologies] = useState<string[]>([])

  const iconOptions = [
    { value: "Layout", label: "Layout (Frontend)" },
    { value: "Server", label: "Server (Backend)" },
    { value: "Database", label: "Database (CMS)" },
    { value: "Workflow", label: "Workflow (DevOps)" },
    { value: "Zap", label: "Zap (Automation)" },
  ]

  useEffect(() => {
    const fetchSkill = async () => {
      try {
        const decodedCategory = decodeURIComponent(params.category)
        setOriginalCategory(decodedCategory)

        // In a real app, you would fetch this from an API
        // For now, we'll use localStorage in the client
        const response = await fetch("/api/skills/get?category=" + encodeURIComponent(decodedCategory))

        if (response.ok) {
          const data = await response.json()
          setCategory(data.category)
          setIcon(data.icon)
          setTechnologies(data.technologies)
        } else {
          toast({
            title: "Error",
            description: "Failed to load skill data",
            variant: "destructive",
          })
          router.push("/admin/skills")
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "An error occurred while loading skill data",
          variant: "destructive",
        })
        router.push("/admin/skills")
      } finally {
        setIsLoadingData(false)
      }
    }

    fetchSkill()
  }, [params.category, router])

  const addTechnology = () => {
    if (technology.trim() && !technologies.includes(technology.trim())) {
      setTechnologies([...technologies, technology.trim()])
      setTechnology("")
    }
  }

  const removeTechnology = (tech: string) => {
    setTechnologies(technologies.filter((t) => t !== tech))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!category.trim()) {
      toast({
        title: "Error",
        description: "Category is required",
        variant: "destructive",
      })
      return
    }

    if (technologies.length === 0) {
      toast({
        title: "Error",
        description: "At least one technology is required",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("/api/skills", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          category,
          icon,
          technologies,
          originalCategory,
        }),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Skill updated successfully",
        })
        router.push("/admin/skills")
        router.refresh()
      } else {
        const data = await response.json()
        toast({
          title: "Error",
          description: data.message || "Failed to update skill",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoadingData) {
    return (
      <div className="container mx-auto p-4 py-8 flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4 py-8 max-w-2xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Edit Skill</h1>
        <Button asChild variant="outline">
          <Link href="/admin/skills" className="flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Skills
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Skill Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="category" className="text-sm font-medium">
                Category Name*
              </label>
              <Input
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Frontend Development"
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="icon" className="text-sm font-medium">
                Icon
              </label>
              <Select value={icon} onValueChange={setIcon}>
                <SelectTrigger>
                  <SelectValue placeholder="Select an icon" />
                </SelectTrigger>
                <SelectContent>
                  {iconOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Technologies*</label>
              <div className="flex gap-2">
                <Input
                  value={technology}
                  onChange={(e) => setTechnology(e.target.value)}
                  placeholder="e.g. React"
                  disabled={isLoading}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      addTechnology()
                    }
                  }}
                />
                <Button
                  type="button"
                  onClick={addTechnology}
                  disabled={isLoading || !technology.trim()}
                  className="bg-primary"
                >
                  <Plus size={16} />
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full"
                  >
                    <span>{tech}</span>
                    <button
                      type="button"
                      onClick={() => removeTechnology(tech)}
                      className="text-primary hover:text-primary/80"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              {technologies.length === 0 && <p className="text-sm text-muted-foreground">No technologies added yet</p>}
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => router.push("/admin/skills")} disabled={isLoading}>
                Cancel
              </Button>
              <Button type="submit" className="bg-primary" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                    Saving...
                  </>
                ) : (
                  "Update Skill"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
