import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import React, { useState } from "react"

interface LinkedAccount {
    id: number
    name: string
    email: string
    icon: ({ className }: { className?: string }) => React.JSX.Element
    connected: boolean
    connectedDate: string
}

// SVG Logo Components
const GoogleLogo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className || "h-5 w-5"} fill="currentColor">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
)

const GitHubLogo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className || "h-5 w-5"} fill="currentColor">
        <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
)

const MicrosoftLogo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className || "h-5 w-5"} fill="currentColor">
        <path d="M0 0h11.377v11.372H0V0zm12.623 0H24v11.372H12.623V0zM0 12.623h11.377V24H0V12.623zm12.623 0H24V24H12.623V12.623z" />
    </svg>
)

const LinkedInLogo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className || "h-5 w-5"} fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
)

export default function LinkedAccountsPage() {
    const [dialogOpen, setDialogOpen] = useState(false)
    const [selectedAccount, setSelectedAccount] = useState<LinkedAccount | null>(null)
    const [actionType, setActionType] = useState<'connect' | 'disconnect'>('connect')

    const linkedAccounts: LinkedAccount[] = [
        {
            id: 1,
            name: "Google",
            email: "chornthorn.kh@gmail.com",
            icon: GoogleLogo,
            connected: true,
            connectedDate: "Connected 6 months ago",
        },
        {
            id: 2,
            name: "GitHub",
            email: "thornchorn",
            icon: GitHubLogo,
            connected: true,
            connectedDate: "Connected 3 months ago",
        },
        {
            id: 3,
            name: "Microsoft",
            email: "Not connected",
            icon: MicrosoftLogo,
            connected: false,
            connectedDate: "",
        },
        {
            id: 4,
            name: "LinkedIn",
            email: "Not connected",
            icon: LinkedInLogo,
            connected: false,
            connectedDate: "",
        },
    ]

    const handleConnectDisconnect = (account: LinkedAccount, action: 'connect' | 'disconnect') => {
        setSelectedAccount(account)
        setActionType(action)
        setDialogOpen(true)
    }

    const handleConfirmAction = () => {
        // Here you would implement the actual connect/disconnect logic
        console.log(`${actionType}ing account:`, selectedAccount?.name)
        setDialogOpen(false)
        setSelectedAccount(null)
    }

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <div>
                <h1 className="text-3xl font-normal text-foreground">Linked Accounts</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Manage third-party accounts linked to your profile
                </p>
            </div>


            {/* Linked Accounts List */}
            <div className="space-y-4">
                {linkedAccounts.map((account) => (
                    <Card key={account.id} className="border border-border py-0">
                        <div className="flex items-center justify-between py-6 px-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-full bg-muted p-2.5">
                                    <account.icon className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div className="py-0.5">
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-sm font-medium text-foreground">{account.name}</h3>
                                        {account.connected && (
                                            <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-500">
                                                Connected
                                            </Badge>
                                        )}
                                    </div>
                                    <p className="text-sm text-muted-foreground">{account.email}</p>
                                    {account.connectedDate && (
                                        <p className="text-xs text-muted-foreground">{account.connectedDate}</p>
                                    )}
                                </div>
                            </div>
                            {account.connected ? (
                                <Button
                                    variant="outline"
                                    className="text-destructive hover:text-destructive"
                                    onClick={() => handleConnectDisconnect(account, 'disconnect')}
                                >
                                    Disconnect
                                </Button>
                            ) : (
                                <Button
                                    variant="outline"
                                    onClick={() => handleConnectDisconnect(account, 'connect')}
                                >
                                    Connect
                                </Button>
                            )}
                        </div>
                    </Card>
                ))}
            </div>


            {/* Confirmation Dialog */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogTitle className="sr-only">
                        {actionType === 'connect' ? 'Connect Account' : 'Disconnect Account'}
                    </DialogTitle>
                    <div className="flex flex-col items-center text-center space-y-6 py-4">
                        {/* Header with Icon */}
                        <div className={`rounded-full p-4 ${actionType === 'connect' ? 'bg-blue-500/10' : 'bg-red-500/10'}`}>
                            {actionType === 'connect' ? (
                                <svg className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                </svg>
                            ) : (
                                <svg className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                </svg>
                            )}
                        </div>

                        {/* Title */}
                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold text-foreground">
                                {actionType === 'connect' ? 'Connect Account' : 'Disconnect Account'}
                            </h2>
                            <p className="text-sm text-muted-foreground max-w-xs">
                                {actionType === 'connect'
                                    ? `Link your ${selectedAccount?.name} account to enable sign-in and data sharing.`
                                    : `Remove the connection to your ${selectedAccount?.name} account. You won't be able to sign in with it anymore.`
                                }
                            </p>
                        </div>

                        {/* Account Info Card */}
                        {selectedAccount && (
                            <div className="w-full bg-muted/50 rounded-lg p-4 border">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-full bg-background p-2 border">
                                        <selectedAccount.icon className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <p className="font-medium text-foreground">{selectedAccount.name}</p>
                                        <p className="text-sm text-muted-foreground">{selectedAccount.email}</p>
                                    </div>
                                    {selectedAccount.connected && actionType === 'disconnect' && (
                                        <div className="flex items-center gap-1 text-xs text-green-600">
                                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                            Connected
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full pt-4">
                            <Button
                                variant="outline"
                                onClick={() => setDialogOpen(false)}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleConfirmAction}
                                className={`flex-1 ${actionType === 'disconnect'
                                    ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                                    : 'bg-primary hover:bg-primary/90'
                                    }`}
                            >
                                {actionType === 'connect' ? 'Connect' : 'Disconnect'}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
