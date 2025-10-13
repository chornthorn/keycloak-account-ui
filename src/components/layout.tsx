import type React from "react"
import { useState } from "react"
import { Sidebar } from "./sidebar"
import { TopNav } from "./top-nav"

interface LayoutProps {
    children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    return (
        <div className="flex min-h-screen flex-col bg-background">
            <TopNav onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
            <div className="mx-auto flex w-full max-w-6xl pt-8">
                <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
                <main className="flex-1 pt-3 pb-8 px-8">{children}</main>
            </div>
        </div>
    )
}
