import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Key, Smartphone, AlertTriangle } from "lucide-react"
import { useState } from "react"
import { useTabs } from "@/hooks/use-tabs"

const tabs = [
    { name: "Authentication", value: "auth" },
    { name: "Account", value: "account" },
]

const enabledPassword = true

export default function SecurityPage() {
    const { activeTab, handleTabChange } = useTabs({
        tabs,
        defaultTab: "auth",
        basePath: "/security"
    });

    const [deleteAccountDialogOpen, setDeleteAccountDialogOpen] = useState(false)

    const handleDeleteAccount = () => {
        setDeleteAccountDialogOpen(true)
    }

    const handleConfirmDeleteAccount = () => {
        // Here you would implement the actual account deletion logic
        console.log('Deleting account')
        setDeleteAccountDialogOpen(false)
    }

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <div>
                <h1 className="text-3xl font-normal text-foreground">Security</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Keep your account secure with these settings
                </p>
            </div>

            <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
                <TabsList className="inline-flex h-auto gap-1 bg-transparent p-0">
                    {tabs.map((tab) => (
                        <TabsTrigger
                            key={tab.value}
                            value={tab.value}
                            className="rounded-lg border border-transparent px-4 py-2 data-[state=active]:border-border data-[state=active]:bg-card"
                        >
                            {tab.name}
                        </TabsTrigger>
                    ))}
                </TabsList>


                <TabsContent value="auth" className="space-y-6">
                    {enabledPassword && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Key className="mr-2 h-5 w-5" />
                                    Password
                                </CardTitle>
                                <CardDescription>
                                    Update your password regularly to keep your account secure.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-foreground">My password</p>
                                        <p className="text-sm text-muted-foreground">Created September 25, 2025 at 4:58 PM.</p>
                                    </div>
                                    <Button variant="outline">Change Password</Button>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Smartphone className="mr-2 h-5 w-5" />
                                Two-Factor Authentication
                            </CardTitle>
                            <CardDescription>
                                Add an extra layer of security to your account with 2FA.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start justify-between">
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-foreground">Authenticator App</p>
                                    <p className="text-sm text-muted-foreground">
                                        Use an authenticator app to generate verification codes.
                                    </p>
                                </div>
                                <Button variant="outline">Set up</Button>
                            </div>
                            <div className="border-t border-border"></div>
                            <div className="flex items-start justify-between">
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-foreground">Passkey</p>
                                    <p className="text-sm text-muted-foreground">
                                        Use biometric authentication or hardware security keys for passwordless sign-in.
                                    </p>
                                </div>
                                <Button variant="outline">Set up</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="account" className="space-y-6">
                    <Card className="border border-destructive/50">
                        <CardHeader>
                            <CardTitle className="flex items-center text-destructive">
                                <AlertTriangle className="mr-2 h-5 w-5" />
                                Danger Zone
                            </CardTitle>
                            <CardDescription>
                                Actions that affect your account security and access.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between rounded-lg p-4">
                                <div>
                                    <p className="font-medium text-foreground">Sign out of all devices</p>
                                    <p className="text-sm text-muted-foreground">
                                        Sign out of all devices except this one
                                    </p>
                                </div>
                                <Button variant="destructive">Sign out</Button>
                            </div>
                            <div className="border-t border-border"></div>
                            <div className="flex items-center justify-between rounded-lg p-4">
                                <div>
                                    <p className="font-medium text-foreground">Delete account</p>
                                    <p className="text-sm text-muted-foreground">
                                        Permanently delete your account and all associated data
                                    </p>
                                </div>
                                <Button variant="destructive" onClick={handleDeleteAccount}>Delete Account</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {/* Delete Account Confirmation Dialog */}
            <Dialog open={deleteAccountDialogOpen} onOpenChange={setDeleteAccountDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogTitle className="sr-only">Delete Account</DialogTitle>
                    <div className="flex flex-col items-center text-center space-y-6 py-4">
                        {/* Header with Icon */}
                        <div className="rounded-full p-4 bg-red-500/10">
                            <AlertTriangle className="h-8 w-8 text-red-500" />
                        </div>

                        {/* Title */}
                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold text-foreground">Delete Account</h2>
                            <p className="text-sm text-muted-foreground max-w-xs">
                                This will permanently delete your account and all data.
                            </p>
                        </div>

                        {/* Warning Notes */}
                        <div className="w-full text-left">
                            <div className="text-xs text-muted-foreground space-y-1">
                                <p className="flex items-start gap-2">
                                    <span className="text-primary mt-0.5">•</span>
                                    <span>All your personal data will be permanently deleted</span>
                                </p>
                                <p className="flex items-start gap-2">
                                    <span className="text-primary mt-0.5">•</span>
                                    <span>You will lose access to all your applications and services</span>
                                </p>
                                <p className="flex items-start gap-2">
                                    <span className="text-primary mt-0.5">•</span>
                                    <span>This action cannot be reversed</span>
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full pt-2">
                            <Button
                                variant="outline"
                                onClick={() => setDeleteAccountDialogOpen(false)}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleConfirmDeleteAccount}
                                className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                                Delete Account
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

