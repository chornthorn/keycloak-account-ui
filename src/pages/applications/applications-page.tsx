import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Grid3x3, Search, CheckCircle2, AlertTriangle } from "lucide-react"
import { useState } from "react"

interface Application {
    id: string
    name: string
    client: string
    applicationType: string
    status: string
    url: string
}

export default function ApplicationsPage() {
    const [searchQuery, setSearchQuery] = useState("")
    const [revokeDialogOpen, setRevokeDialogOpen] = useState(false)
    const [selectedApp, setSelectedApp] = useState<Application | null>(null)

    const applications: Application[] = [
        {
            id: "account-console",
            name: "account-console",
            client: "account-console",
            applicationType: "Internal",
            status: "In use",
            url: "https://identity.khode.io/realms/demo/account/",
        },
    ]

    const handleRevokeApp = (app: Application) => {
        setSelectedApp(app)
        setRevokeDialogOpen(true)
    }

    const handleConfirmRevoke = () => {
        // Here you would implement the actual revoke logic
        console.log(`Revoking application:`, selectedApp?.name)
        setRevokeDialogOpen(false)
        setSelectedApp(null)
    }

    const filteredApplications = applications.filter((app) =>
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.applicationType.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <div>
                <h1 className="text-3xl font-normal text-foreground">Applications</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Manage third-party applications that have access to your account
                </p>
            </div>

            {/* Search */}
            {applications.length >= 3 && (
                <div className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pb-3 pt-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Search applications..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                </div>
            )}

            {/* Applications Grid */}
            <div className={applications.length < 3 ? "pt-4" : ""}>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-xl font-medium text-foreground">
                        Connected applications ({filteredApplications.length})
                    </h2>
                </div>

                <div className="space-y-4">
                    {filteredApplications.map((app) => (
                        <Card key={app.id} className="border border-border py-0">
                            <div className="py-6 px-6">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-4">
                                        <div className="rounded-lg bg-muted p-2.5">
                                            <Grid3x3 className="h-5 w-5 text-muted-foreground" />
                                        </div>
                                        <div className="space-y-3">
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h3 className="text-sm font-medium text-foreground">{app.name}</h3>
                                                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-500">
                                                        <CheckCircle2 className="mr-1 h-3 w-3" />
                                                        {app.status}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm text-muted-foreground">{app.applicationType} application</p>
                                            </div>

                                            <div className="space-y-2">
                                                <div className="flex flex-col sm:flex-row sm:gap-6 space-y-2 sm:space-y-0">
                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <span>Client: {app.client}</span>
                                                    </div>
                                                </div>
                                                <div className="text-sm text-muted-foreground">
                                                    <span className="font-medium">URL:</span>
                                                    <p className="ml-1 truncate sm:whitespace-normal inline">
                                                        {app.url}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="text-destructive hover:text-destructive"
                                            onClick={() => handleRevokeApp(app)}
                                        >
                                            Revoke
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {filteredApplications.length === 0 && (
                    <Card className="border border-border py-0">
                        <div className="flex flex-col items-center justify-center py-12 px-6">
                            <p className="mt-4 text-sm text-muted-foreground">
                                No applications found matching your search
                            </p>
                        </div>
                    </Card>
                )}
            </div>


            {/* Revoke Confirmation Dialog */}
            <Dialog open={revokeDialogOpen} onOpenChange={setRevokeDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogTitle className="sr-only">Revoke Application Access</DialogTitle>
                    <div className="flex flex-col items-center text-center space-y-6 py-4">
                        {/* Warning Icon */}
                        <div className="rounded-full p-4 bg-red-500/10">
                            <AlertTriangle className="h-8 w-8 text-red-500" />
                        </div>

                        {/* Title */}
                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold text-foreground">
                                Revoke Application Access
                            </h2>
                            <p className="text-sm text-muted-foreground max-w-xs">
                                Are you sure you want to revoke access for this application? This action cannot be undone.
                            </p>
                        </div>

                        {/* Application Info Card */}
                        {selectedApp && (
                            <div className="w-full bg-muted/50 rounded-lg p-4 border">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-full bg-background p-2 border">
                                        <Grid3x3 className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <p className="font-medium text-foreground">{selectedApp.name}</p>
                                        <p className="text-sm text-muted-foreground">{selectedApp.applicationType} application</p>
                                    </div>
                                    {selectedApp.status === "In use" && (
                                        <div className="flex items-center gap-1 text-xs text-green-600">
                                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                            {selectedApp.status}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full pt-2">
                            <Button
                                variant="outline"
                                onClick={() => setRevokeDialogOpen(false)}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleConfirmRevoke}
                                className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                                Revoke Access
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

