"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState("")

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        if (email) {
            localStorage.setItem("user", email)
            router.push("/dashboard")
        }
    }

    return (
        <div className="flex h-screen w-full items-center justify-center bg-gray-900">
            <Card className="w-[350px] border-gray-800 bg-gray-950 text-white">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        HackaSync
                    </CardTitle>
                    <CardDescription className="text-center text-gray-400">
                        Enter your email to access the workspace
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleLogin}>
                    <CardContent>
                        <div className="grid w-full items-center gap-4">
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="email" className="text-gray-300">Email</Label>
                                <Input
                                    id="email"
                                    placeholder="dev@example.com"
                                    className="bg-gray-900 border-gray-800 text-white placeholder:text-gray-600 focus-visible:ring-blue-500"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                            Enter Workspace
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
