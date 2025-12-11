"use client"

import { useEffect, useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Project, Idea } from "@/lib/mock-data"
import { ArrowLeft, Plus } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function ProjectDetailsPage() {
    const params = useParams<{ projectId: string }>()
    const [project, setProject] = useState<Project | null>(null)
    const [ideas, setIdeas] = useState<Idea[]>([])

    useEffect(() => {
        if (!params.projectId) return

        // In a real app, we'd fetch specific project by ID from API
        fetch("/api/projects")
            .then(res => res.json())
            .then((data: Project[]) => {
                const found = data.find(p => p.id === params.projectId)
                setProject(found || null)
            })

        fetch(`/api/projects/${params.projectId}/ideas`)
            .then(res => res.json())
            .then(setIdeas)
    }, [params.projectId])

    if (!project) return <div className="p-8">Loading or Project not found...</div>

    return (
        <div className="space-y-8 h-full flex flex-col">
            <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/dashboard/idea-bucket"><ArrowLeft className="h-5 w-5" /></Link>
                </Button>
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">{project.name}</h2>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                        <span>{project.status}</span>
                        <span>•</span>
                        <span>{project.tags.join(', ')}</span>
                    </div>
                </div>
            </div>

            <Tabs defaultValue="overview" className="flex-1 flex flex-col">
                <TabsList className="w-full justify-start border-b rounded-none p-0 h-auto bg-transparent">
                    <TabsTrigger value="overview" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 py-2">Overview</TabsTrigger>
                    <TabsTrigger value="ideas" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 py-2">Ideas</TabsTrigger>
                    <TabsTrigger value="ai-research" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 py-2 disabled:opacity-50">AI Research (WIP)</TabsTrigger>
                    <TabsTrigger value="context" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 py-2">Context</TabsTrigger>
                    <TabsTrigger value="comm-log" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 py-2">Comm Log</TabsTrigger>
                </TabsList>

                <div className="flex-1 mt-6">
                    <TabsContent value="overview">
                        <Card>
                            <CardHeader>
                                <CardTitle>Project Description</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p>{project.description}</p>
                                <div className="mt-4 p-4 border rounded-lg bg-gray-50 dark:bg-gray-900 border-dashed">
                                    <p className="text-sm text-gray-500 text-center">Team notes and README placeholder</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="ideas">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold">Brainstorming</h3>
                            <Button size="sm"><Plus className="mr-2 h-4 w-4" /> Add Idea</Button>
                        </div>
                        <div className="grid gap-4">
                            {ideas.length === 0 && <p className="text-muted-foreground">No ideas yet.</p>}
                            {ideas.map(idea => (
                                <Card key={idea.id}>
                                    <CardHeader className="p-4">
                                        <div className="flex justify-between">
                                            <CardTitle className="text-lg">{idea.title}</CardTitle>
                                            <Badge variant="outline">{idea.votes} votes</Badge>
                                        </div>
                                        <CardDescription>{idea.description}</CardDescription>
                                    </CardHeader>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="ai-research">
                        <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
                            <p className="text-muted-foreground">AI Research Agent Placeholder</p>
                        </div>
                    </TabsContent>

                    <TabsContent value="context">
                        <div className="space-y-4">
                            <Card>
                                <CardHeader><CardTitle>Context & Constraints</CardTitle></CardHeader>
                                <CardContent><p className="text-muted-foreground">Add technical constraints and resources here.</p></CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="comm-log">
                        <div className="space-y-4">
                            <Card>
                                <CardHeader><CardTitle>Team Chat</CardTitle></CardHeader>
                                <CardContent><p className="text-muted-foreground">Message board placeholder.</p></CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </div>
            </Tabs>
        </div>
    )
}
