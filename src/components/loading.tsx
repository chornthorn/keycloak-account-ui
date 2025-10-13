import { Spinner } from "@/components/ui/spinner"

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <Spinner className="size-6" />
      <p className="text-muted-foreground">Loading...</p>
    </div>
  )
}
