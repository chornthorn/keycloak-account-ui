import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { mockGroups } from "@/lib/mock-data"
import type { Group } from "@/types"

export default function GroupsPage() {
    const groups: Group[] = mockGroups

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <div>
                <h1 className="text-3xl font-normal text-foreground">Groups</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    View groups that you are associated with
                </p>
            </div>
            {/* Mobile Card View */}
            <div className="md:hidden space-y-4">
                {groups.map((group) => (
                    <Card key={group.id} className="p-6">
                        <div className="space-y-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="font-semibold text-foreground">{group.name}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        {group.path}
                                    </p>
                                </div>
                                <Badge variant={group.directMembership ? "default" : "outline"}>
                                    {group.directMembership ? "Direct" : "Indirect"}
                                </Badge>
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
                            <TableHead className="w-[30%] py-4 px-6 font-semibold text-foreground">
                                Name
                            </TableHead>
                            <TableHead className="w-[40%] py-4 px-6 font-semibold text-foreground">
                                Path
                            </TableHead>
                            <TableHead className="w-[30%] py-4 px-6 font-semibold text-foreground">
                                Direct membership
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {groups.map((group, index) => (
                            <TableRow
                                key={group.id}
                                className={`hover:bg-muted/50 transition-colors ${index !== groups.length - 1 ? 'border-b border-border/50' : ''
                                    }`}
                            >
                                <TableCell className="py-4 px-6 font-medium">
                                    {group.name}
                                </TableCell>
                                <TableCell className="py-4 px-6 text-muted-foreground">
                                    {group.path}
                                </TableCell>
                                <TableCell className="py-4 px-6">
                                    <Badge variant={group.directMembership ? "default" : "outline"}>
                                        {group.directMembership ? "Direct" : "Indirect"}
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
