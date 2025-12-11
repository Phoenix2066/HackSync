"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, CheckSquare } from "lucide-react"
import { Task } from "@/lib/mock-data"

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>([])
    const [loading, setLoading] = useState(true)
    const [open, setOpen] = useState(false)

    // New Task Form State
    const [newTaskTitle, setNewTaskTitle] = useState("")

    const fetchTasks = () => {
        setLoading(true)
        fetch("/api/tasks")
            .then(res => res.json())
            .then(data => {
                setTasks(data)
                setLoading(false)
            })
    }

    useEffect(() => {
        fetchTasks()
    }, [])

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newTaskTitle) return

        await fetch("/api/tasks", {
            method: "POST",
            body: JSON.stringify({
                title: newTaskTitle,
                description: "Created via Quick Add",
                priority: "medium",
                status: "todo"
            })
        })

        setNewTaskTitle("")
        setOpen(false)
        fetchTasks()
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Tasks</h2>
                    <p className="text-muted-foreground">Manage your to-do list for efficient hacking.</p>
                </div>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2 h-4 w-4" /> Add Task</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Add New Task</DialogTitle>
                            <DialogDescription>
                                Create a quick task to keep track of work.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleCreateTask}>
                            <div className="grid gap-4 py-4">
                                <div className="flex flex-col gap-2">
                                    <Label htmlFor="title">Task Title</Label>
                                    <Input
                                        id="title"
                                        value={newTaskTitle}
                                        onChange={(e) => setNewTaskTitle(e.target.value)}
                                        placeholder="Fix login bug..."
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">Create Task</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4">
                {tasks.map((task) => (
                    <Card key={task.id}>
                        <CardHeader className="p-4 flex flex-row items-center space-y-0 gap-4">
                            <CheckSquare className={`h-5 w-5 ${task.status === 'done' ? 'text-green-500' : 'text-gray-400'}`} />
                            <div className="flex-1">
                                <CardTitle className="text-base">{task.title}</CardTitle>
                                <CardDescription>{task.description}</CardDescription>
                            </div>
                            <Badge variant={task.priority === 'high' ? 'destructive' : 'secondary'}>
                                {task.priority}
                            </Badge>
                            <Badge variant="outline">{task.status}</Badge>
                        </CardHeader>
                    </Card>
                ))}
                {tasks.length === 0 && !loading && (
                    <div className="text-center p-8 text-muted-foreground">No tasks found. Create one!</div>
                )}
            </div>
        </div>
    )
}
