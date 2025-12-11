export type Project = {
    id: string
    name: string
    description: string
    tags: string[]
    status: 'active' | 'completed' | 'archived'
}

export type Idea = {
    id: string
    projectId: string
    title: string
    description: string
    votes: number
}

export type Task = {
    id: string
    title: string
    description: string
    priority: 'low' | 'medium' | 'high'
    status: 'todo' | 'doing' | 'done'
}

// Mock Data Store
let projects: Project[] = [
    { id: '1', name: 'HackaSync', description: 'The AI Hackathon Workspace', tags: ['AI', 'React', 'Next.js'], status: 'active' },
    { id: '2', name: 'EcoTracker', description: 'Carbon footprint tracking app', tags: ['Green', 'Mobile'], status: 'active' }
]

let ideas: Idea[] = [
    { id: '1', projectId: '1', title: 'AI Chatbot', description: 'Use Gemini API for suggestions', votes: 5 },
    { id: '2', projectId: '1', title: 'Real-time Collab', description: 'Use WebSockets', votes: 3 }
]

let tasks: Task[] = [
    { id: '1', title: 'Setup Repo', description: 'Initialize Next.js project', priority: 'high', status: 'done' },
    { id: '2', title: 'Design Database', description: 'Draft Prisma schema', priority: 'high', status: 'doing' }
]

// Mock Service Functions
export const getProjects = async () => projects
export const getProjectById = async (id: string) => projects.find(p => p.id === id)
export const createProject = async (p: Omit<Project, 'id'>) => {
    const newProject = { ...p, id: Math.random().toString(36).substr(2, 9) }
    projects.push(newProject)
    return newProject
}

export const getIdeas = async (projectId: string) => ideas.filter(i => i.projectId === projectId)
export const createIdea = async (i: Omit<Idea, 'id'>) => {
    const newIdea = { ...i, id: Math.random().toString(36).substr(2, 9) }
    ideas.push(newIdea)
    return newIdea
}

export const getTasks = async () => tasks
export const createTask = async (t: Omit<Task, 'id'>) => {
    const newTask = { ...t, id: Math.random().toString(36).substr(2, 9) }
    tasks.push(newTask)
    return newTask
}
