import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu, LogOut, Building2 } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Link, useNavigate } from "react-router-dom"
import { getCurrentUserOrganization, currentUser } from "@/lib/mock-data"

interface TopNavProps {
  onMenuClick: () => void
}

export function TopNav({ onMenuClick }: TopNavProps) {
  const navigate = useNavigate()
  const organization = getCurrentUserOrganization() || { name: 'Unknown Organization' }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background lg:static">
      <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 text-foreground hover:bg-accent lg:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden md:flex h-8 w-8 items-center justify-center">
            <svg viewBox="0 0 24 24" className="h-8 w-8 text-foreground" fill="currentColor">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18L19.82 8 12 11.82 4.18 8 12 4.18zM4 9.5l7 3.5v7l-7-3.5v-7zm16 0v7l-7 3.5v-7l7-3.5z" />
            </svg>
          </div>
        </div>

        <nav className="absolute left-1/2 flex -translate-x-1/2 items-center gap-6">
          <Link to="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Dashboard</Link>
          <button className="text-sm font-medium text-foreground">My Account</button>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background">
                <Avatar className="h-8 w-8 cursor-pointer">
                  <AvatarFallback className="bg-muted text-xs font-medium">AM</AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">{currentUser.firstName} {currentUser.lastName}</p>
                  <p className="text-xs text-muted-foreground">{currentUser.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate("/organizations")}>
                <Building2 className="mr-2 h-4 w-4" />
                <div className="flex flex-col">
                  <span className="text-sm">{organization.name}</span>
                  <span className="text-xs text-muted-foreground">Organization</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sign Out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
