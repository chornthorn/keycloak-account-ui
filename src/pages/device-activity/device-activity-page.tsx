import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Monitor, Smartphone, ChevronDown, ChevronUp, AlertTriangle } from "lucide-react"

export default function DeviceActivityPage() {
    const [collapsedDevices, setCollapsedDevices] = useState<Record<number, boolean>>({})
    const [dialogOpen, setDialogOpen] = useState(false)
    const [selectedDevice, setSelectedDevice] = useState<typeof devices[0] | null>(null)
    const [signOutAllDialogOpen, setSignOutAllDialogOpen] = useState(false)

    const toggleDeviceDetails = (deviceId: number) => {
        setCollapsedDevices(prev => ({
            ...prev,
            [deviceId]: !prev[deviceId]
        }))
    }

    const handleRemoveDevice = (device: typeof devices[0]) => {
        setSelectedDevice(device)
        setDialogOpen(true)
    }

    const handleConfirmRemove = () => {
        // Here you would implement the actual device removal logic
        console.log('Removing device:', selectedDevice?.osBrowser)
        setDialogOpen(false)
        setSelectedDevice(null)
    }

    const handleSignOutAll = () => {
        setSignOutAllDialogOpen(true)
    }

    const handleConfirmSignOutAll = () => {
        // Here you would implement the actual sign out all logic
        console.log('Signing out all devices')
        setSignOutAllDialogOpen(false)
    }

    const devices = [
        {
            id: 1,
            osBrowser: "Mac OS X 10.15.7 / Chrome/141.0.0",
            type: "Desktop",
            icon: Monitor,
            ip: "172.18.0.1",
            lastAccessed: "October 6, 2025 at 7:58 PM",
            clients: "Account Console",
            started: "October 6, 2025 at 7:47 PM",
            expires: "October 7, 2025 at 5:47 AM",
            current: true,
        },
        {
            id: 2,
            osBrowser: "iOS 17.2 / Safari/17.2",
            type: "Mobile",
            icon: Smartphone,
            ip: "192.168.1.101",
            lastAccessed: "October 5, 2025 at 3:22 PM",
            clients: "Mobile App",
            started: "October 5, 2025 at 2:15 PM",
            expires: "October 6, 2025 at 2:15 PM",
            current: false,
        },
        {
            id: 3,
            osBrowser: "Windows 11 / Edge/120.0",
            type: "Desktop",
            icon: Monitor,
            ip: "10.0.0.50",
            lastAccessed: "October 4, 2025 at 9:30 AM",
            clients: "Web Console",
            started: "October 4, 2025 at 8:45 AM",
            expires: "October 5, 2025 at 8:45 AM",
            current: false,
        },
        {
            id: 4,
            osBrowser: "Android 13 / Chrome/141.0.0",
            type: "Mobile",
            icon: Smartphone,
            ip: "203.0.113.45",
            lastAccessed: "October 2, 2025 at 6:15 PM",
            clients: "API Client",
            started: "October 2, 2025 at 5:30 PM",
            expires: "October 3, 2025 at 5:30 PM",
            current: false,
        },
    ]

    // Initialize collapsed state - all devices collapsed by default on mobile
    useEffect(() => {
        const initialState: Record<number, boolean> = {}
        devices.forEach(device => {
            // Collapse all devices by default
            initialState[device.id] = true
        })
        setCollapsedDevices(initialState)
    }, [])


    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <div>
                <h1 className="text-3xl font-normal text-foreground">Device Activity</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Manage devices and monitor account activity
                </p>
            </div>

            {/* Active Devices */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-medium text-foreground">Your devices</h2>
                    <Button
                        variant="outline"
                        className="text-destructive hover:text-destructive border-destructive/20"
                        onClick={handleSignOutAll}
                    >
                        Sign Out All
                    </Button>
                </div>
                <div className="space-y-4">
                    {devices.map((device) => (
                        <Card key={device.id} className="border border-border py-0 overflow-hidden">
                            <div className="p-6">
                                {/* Header with icon and status */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-primary/10 p-3">
                                            <device.icon className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-semibold text-foreground">{device.osBrowser}</h3>
                                                {device.current && (
                                                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-500 border-green-200 dark:border-green-800">
                                                        Current session
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground">{device.type}</p>
                                        </div>
                                    </div>
                                    {!device.current && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="text-destructive hover:text-destructive border-destructive/20"
                                            onClick={() => handleRemoveDevice(device)}
                                        >
                                            Remove
                                        </Button>
                                    )}
                                </div>

                                {/* Device Information - Collapsible on Mobile */}
                                <Collapsible open={!collapsedDevices[device.id]} onOpenChange={() => toggleDeviceDetails(device.id)}>
                                    <CollapsibleTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="w-full justify-between md:hidden -mb-2"
                                        >
                                            Device Details
                                            {collapsedDevices[device.id] ? (
                                                <ChevronDown className="h-4 w-4" />
                                            ) : (
                                                <ChevronUp className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent className="md:hidden">
                                        <div className="grid grid-cols-1 gap-4 pt-2">
                                            <div className="space-y-3">
                                                <div>
                                                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                                                        IP Address
                                                    </div>
                                                    <div className="font-mono text-sm">
                                                        {device.ip}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                                                        Expires
                                                    </div>
                                                    <div className="text-sm text-foreground">
                                                        {device.expires}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <div>
                                                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                                                        Last Accessed
                                                    </div>
                                                    <div className="text-sm text-foreground flex items-center gap-2">
                                                        {device.lastAccessed}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                                                        Started
                                                    </div>
                                                    <div className="text-sm text-foreground">
                                                        {device.started}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <div>
                                                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                                                        Clients
                                                    </div>
                                                    <div className="text-sm text-foreground">
                                                        {device.clients}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CollapsibleContent>
                                    {/* Always visible on desktop */}
                                    <div className="hidden md:grid md:grid-cols-3 gap-4">
                                        <div className="space-y-3">
                                            <div>
                                                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                                                    IP Address
                                                </div>
                                                <div className="font-mono text-sm">
                                                    {device.ip}
                                                </div>
                                            </div>
                                            <div>
                                                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                                                    Expires
                                                </div>
                                                <div className="text-sm text-foreground">
                                                    {device.expires}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <div>
                                                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                                                    Last Accessed
                                                </div>
                                                <div className="text-sm text-foreground flex items-center gap-2">
                                                    {device.lastAccessed}
                                                </div>
                                            </div>
                                            <div>
                                                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                                                    Started
                                                </div>
                                                <div className="text-sm text-foreground">
                                                    {device.started}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <div>
                                                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                                                    Clients
                                                </div>
                                                <div className="text-sm text-foreground">
                                                    {device.clients}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Collapsible>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Remove Device Dialog */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogTitle className="sr-only">Remove Device</DialogTitle>
                    <div className="flex flex-col items-center text-center space-y-6 py-4">
                        {/* Header with Icon */}
                        <div className="rounded-full p-4 bg-red-500/10">
                            <AlertTriangle className="h-8 w-8 text-red-500" />
                        </div>

                        {/* Title */}
                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold text-foreground">Remove Device</h2>
                            <p className="text-sm text-muted-foreground max-w-xs">
                                This will remove this device from your account.
                            </p>
                        </div>

                        {/* Device Info Card */}
                        {selectedDevice && (
                            <div className="w-full bg-muted/50 rounded-lg p-4 border">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-full bg-background p-2 border">
                                        <selectedDevice.icon className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <p className="font-medium text-foreground">{selectedDevice.osBrowser}</p>
                                        <p className="text-sm text-muted-foreground">{selectedDevice.type}</p>
                                        <p className="text-xs text-muted-foreground">IP: {selectedDevice.ip}</p>
                                    </div>
                                </div>
                            </div>
                        )}


                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full pt-2">
                            <Button
                                variant="outline"
                                onClick={() => setDialogOpen(false)}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleConfirmRemove}
                                className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                                Remove Device
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Sign Out All Devices Dialog */}
            <Dialog open={signOutAllDialogOpen} onOpenChange={setSignOutAllDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogTitle className="sr-only">Sign Out All Devices</DialogTitle>
                    <div className="flex flex-col items-center text-center space-y-6 py-4">
                        {/* Header with Icon */}
                        <div className="rounded-full p-4 bg-red-500/10">
                            <AlertTriangle className="h-8 w-8 text-red-500" />
                        </div>

                        {/* Title */}
                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold text-foreground">Sign Out All Devices</h2>
                            <p className="text-sm text-muted-foreground max-w-xs">
                                This will sign out all other devices.
                            </p>
                        </div>

                        {/* Device Count Info */}
                        <div className="w-full bg-muted/50 rounded-lg p-4 border">
                            <div className="text-center">
                                <p className="font-medium text-foreground">Total Devices</p>
                                <p className="text-2xl font-bold text-foreground">{devices.length}</p>
                                <p className="text-sm text-muted-foreground">devices will be signed out</p>
                            </div>
                        </div>


                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full pt-2">
                            <Button
                                variant="outline"
                                onClick={() => setSignOutAllDialogOpen(false)}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleConfirmSignOutAll}
                                className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                                Sign Out All
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}