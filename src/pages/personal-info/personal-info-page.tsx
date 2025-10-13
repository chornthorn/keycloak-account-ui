import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useState } from "react"
import { currentUser } from "@/lib/mock-data"

export default function PersonalInfoPage() {
    const [formData, setFormData] = useState({
        username: currentUser.email,
        email: currentUser.email,
        firstName: currentUser.firstName,
        lastName: currentUser.lastName,
    })

    const [isPhotoDialogOpen, setIsPhotoDialogOpen] = useState(false)
    const [photoUrl, setPhotoUrl] = useState("")

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSave = () => {
        // Handle save logic
        console.log("Saving data:", formData)
    }

    const handleSetPhotoUrl = () => {
        // Handle setting photo URL
        if (photoUrl.trim()) {
            console.log("Setting photo URL:", photoUrl)
            setIsPhotoDialogOpen(false)
            setPhotoUrl("")
        }
    }

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <div>
                <h1 className="text-3xl font-normal text-foreground">Personal info</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Manage your basic information
                </p>
            </div>

            <Card className="border border-border py-0">
                <div className="space-y-6 py-6 px-6">
                    <div className="border-b border-border pb-4">
                        <h2 className="text-lg font-medium text-foreground">General</h2>
                    </div>

                    <div className="space-y-6">
                        {/* Profile Picture */}
                        <div className="flex items-center gap-6">
                            <Avatar className="h-20 w-20">
                                <AvatarFallback className="bg-primary/10 text-lg font-medium text-primary">
                                    TC
                                </AvatarFallback>
                            </Avatar>
                            <div className="space-y-2">
                                <Dialog open={isPhotoDialogOpen} onOpenChange={setIsPhotoDialogOpen}>
                                    <DialogTrigger asChild>
                                        <Button variant="outline" size="sm">
                                            Change photo
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-md">
                                        <DialogHeader>
                                            <DialogTitle>Set Profile Photo URL</DialogTitle>
                                        </DialogHeader>
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="photoUrl" className="text-sm font-medium">
                                                    Image URL
                                                </Label>
                                                <Input
                                                    id="photoUrl"
                                                    type="url"
                                                    placeholder="https://example.com/image.jpg"
                                                    value={photoUrl}
                                                    onChange={(e) => setPhotoUrl(e.target.value)}
                                                />
                                            </div>

                                            <div className="text-xs text-muted-foreground">
                                                <p>• Enter a direct URL to an image</p>
                                                <p>• Supported formats: JPG, PNG, GIF, WebP, SVG</p>
                                            </div>

                                            <div className="flex justify-end gap-2 pt-4">
                                                <Button
                                                    variant="outline"
                                                    onClick={() => {
                                                        setIsPhotoDialogOpen(false)
                                                        setPhotoUrl("")
                                                    }}
                                                >
                                                    Cancel
                                                </Button>
                                                <Button
                                                    onClick={handleSetPhotoUrl}
                                                    disabled={!photoUrl.trim()}
                                                >
                                                    Set Photo
                                                </Button>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                                <p className="text-xs text-muted-foreground">
                                    A photo helps personalize your account
                                </p>
                            </div>
                        </div>

                        {/* First Name and Last Name Fields - Side by Side */}
                        <div className="grid grid-cols-2 gap-6">
                            <div className="grid gap-3">
                                <Label htmlFor="firstName" className="text-sm font-normal text-foreground">
                                    First name <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="firstName"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="lastName" className="text-sm font-normal text-foreground">
                                    Last name <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="lastName"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Username and Email Fields - Responsive Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid gap-3">
                                <Label htmlFor="username" className="text-sm font-normal text-foreground">
                                    Username
                                </Label>
                                <Input
                                    id="username"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    className="bg-muted/50"
                                    disabled
                                />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="email" className="text-sm font-normal text-foreground">
                                    Email <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Save Button for General Section */}
                    <div className="flex justify-end pt-4">
                        <Button onClick={handleSave} className="px-8">
                            Save
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    )
}

