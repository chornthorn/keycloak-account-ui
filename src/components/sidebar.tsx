import { User, Shield, Link2, Monitor, Grid3x3, Building2, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { Link, useLocation } from "react-router-dom"

const sections = [
    {
        title: "",
        items: [
            { name: "Personal Info", icon: User, href: "/", disabled: false },
            { name: "Security", icon: Shield, href: "/security", disabled: false },
        ],
    },
    {
        title: "",
        items: [
            { name: "Linked Accounts", icon: Link2, href: "/linked-accounts", disabled: false },
            { name: "Device Activity", icon: Monitor, href: "/device-activity", disabled: false },
        ],
    },
    {
        title: "",
        items: [
            { name: "Applications", icon: Grid3x3, href: "/applications", disabled: false },
            { name: "Groups", icon: Users, href: "/groups", disabled: false },
            { name: "Organizations", icon: Building2, href: "/organizations", disabled: false },
        ],
    },
]

const legalNavigation = [
    { name: "Terms & Conditions", href: "/terms-conditions", disabled: false },
    { name: "Privacy Policy", href: "/privacy-policy", disabled: false },
]

interface SidebarProps {
    isOpen: boolean
    onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
    const { pathname } = useLocation()

    return (
        <>
            {isOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} aria-hidden="true" />}

            <aside
                className={cn(
                    "flex h-screen w-64 flex-col overflow-y-auto bg-background transition-transform duration-300 ease-in-out",
                    // Mobile: fixed positioning with slide animation
                    "fixed left-0 top-0 z-50",
                    // Desktop: sticky positioning
                    "lg:sticky lg:top-0",
                    // Show/hide on mobile based on isOpen state
                    isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
                )}
            >

                {/* Main content - takes up available space */}
                <div className="flex-1 p-4">
                    <div className="mb-6 space-y-1">
                        <h2 className="px-3 text-md font-semibold text-sidebar-foreground">Account Settings</h2>
                        <p className="px-3 text-xs text-muted-foreground">Manage your account preferences</p>
                    </div>

                    <nav className="space-y-1">
                        {sections.map((section, idx) => (
                            <div key={idx}>
                                <div className="my-4 h-px bg-border" />
                                <div className="space-y-1">
                                    {section.items.filter(item => !item.disabled).map((item) => (
                                        <Link
                                            key={item.name}
                                            to={item.href}
                                            onClick={() => onClose()}
                                            className={cn(
                                                "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                                                pathname === item.href
                                                    ? "bg-sidebar-accent text-primary"
                                                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground",
                                            )}
                                        >
                                            <item.icon className={cn("h-4 w-4", pathname === item.href ? "text-primary" : "text-muted-foreground")} />
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Legal Links - pinned to bottom */}
                <div className="px-4 py-3 border-t border-border">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        {legalNavigation.filter(item => !item.disabled).map((item, index) => (
                            <div key={item.name} className="flex items-center gap-1">
                                <Link
                                    to={item.href}
                                    onClick={() => onClose()}
                                    className={cn(
                                        "transition-colors hover:text-sidebar-foreground",
                                        pathname === item.href
                                            ? "text-primary"
                                            : "text-muted-foreground hover:text-sidebar-foreground",
                                    )}
                                >
                                    {item.name}
                                </Link>
                                {index < legalNavigation.length - 1 && (
                                    <span className="text-muted-foreground/50">•</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </aside>
        </>
    )
}
