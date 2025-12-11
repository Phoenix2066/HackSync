import { NextResponse } from 'next/server'
import { getTasks, createTask } from '@/lib/mock-data'

export async function GET() {
    const tasks = await getTasks()
    return NextResponse.json(tasks)
}

export async function POST(request: Request) {
    const body = await request.json()
    const { title, description, priority, status } = body

    if (!title) {
        return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    const newTask = await createTask({
        title,
        description: description || '',
        priority: priority || 'medium',
        status: status || 'todo'
    })

    return NextResponse.json(newTask)
}
