import { NextResponse } from 'next/server'
import { getProjects, createProject, Project } from '@/lib/mock-data'

export async function GET() {
    const projects = await getProjects()
    return NextResponse.json(projects)
}

export async function POST(request: Request) {
    const body = await request.json()
    const { name, description, tags } = body

    if (!name) {
        return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }

    const newProject = await createProject({
        name,
        description: description || '',
        tags: tags || [],
        status: 'active'
    })

    return NextResponse.json(newProject)
}
