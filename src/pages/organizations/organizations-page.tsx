import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { mockOrganizations } from "@/lib/mock-data"
import type { Organization } from "@/types"

export default function OrganizationsPage() {
    const organizations: Organization[] = mockOrganizations

    const getMembershipBadgeVariant = (membershipType: Organization['membershipType']) => {
        switch (membershipType) {
            case 'owner':
                return 'default'
            case 'admin':
                return 'secondary'
            case 'member':
                return 'outline'
            default:
                return 'outline'
        }
    }

    const getMembershipLabel = (membershipType: Organization['membershipType']) => {
        switch (membershipType) {
            case 'owner':
                return 'Owner'
            case 'admin':
                return 'Admin'
            case 'member':
                return 'Member'
            default:
                return membershipType
        }
    }

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <div>
                <h1 className="text-3xl font-normal text-foreground">Organizations</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    View organizations that you joined
                </p>
            </div>
            {/* Mobile Card View */}
            <div className="md:hidden space-y-4">
                {organizations.map((org) => (
                    <Card key={org.id} className="p-6">
                        <div className="space-y-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="font-semibold text-foreground">{org.name}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        {org.description || 'No description'}
                                    </p>
                                </div>
                                <Badge variant={getMembershipBadgeVariant(org.membershipType)}>
                                    {getMembershipLabel(org.membershipType)}
                                </Badge>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-foreground mb-2">Domains</p>
                                <div className="flex flex-wrap gap-1">
                                    {org.domains.map((domain, index) => (
                                        <Badge key={index} variant="outline" className="text-xs">
                                            {domain}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block rounded-lg border border-border overflow-x-auto">
                <Table className="min-w-[600px]">
                    <TableHeader className="bg-muted/30">
                        <TableRow className="hover:bg-muted/30 border-b border-border">
                            <TableHead className="w-[25%] py-4 px-6 font-semibold text-foreground">
                                Name
                            </TableHead>
                            <TableHead className="w-[25%] py-4 px-6 font-semibold text-foreground">
                                Domains
                            </TableHead>
                            <TableHead className="w-[35%] py-4 px-6 font-semibold text-foreground">
                                Description
                            </TableHead>
                            <TableHead className="w-[15%] py-4 px-6 font-semibold text-foreground">
                                Membership
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {organizations.map((org, index) => (
                            <TableRow
                                key={org.id}
                                className={`hover:bg-muted/50 transition-colors ${index !== organizations.length - 1 ? 'border-b border-border/50' : ''
                                    }`}
                            >
                                <TableCell className="py-4 px-6 font-medium">
                                    {org.name}
                                </TableCell>
                                <TableCell className="py-4 px-6">
                                    <div className="flex flex-wrap gap-1">
                                        {org.domains.map((domain, index) => (
                                            <Badge key={index} variant="outline" className="text-xs">
                                                {domain}
                                            </Badge>
                                        ))}
                                    </div>
                                </TableCell>
                                <TableCell className="py-4 px-6 text-muted-foreground">
                                    {org.description || 'No description'}
                                </TableCell>
                                <TableCell className="py-4 px-6">
                                    <Badge variant={getMembershipBadgeVariant(org.membershipType)}>
                                        {getMembershipLabel(org.membershipType)}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
