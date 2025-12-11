import { NextResponse } from 'next/server'
import { getIdeas, createIdea } from '@/lib/mock-data'

export async function GET(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
    const { projectId } = await params
    const ideas = await getIdeas(projectId)
    return NextResponse.json(ideas)
}

export async function POST(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
    const { projectId } = await params
    const body = await request.json()
    const { title, description } = body

    if (!title) {
        return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    const newIdea = await createIdea({
        projectId,
        title,
        description: description || '',
        votes: 0
    })

    return NextResponse.json(newIdea)
}
