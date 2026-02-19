import { Badge } from "@/components/ui/badge";
import { Status } from "@/types/problem";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: Status }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-xs font-medium",
        status === "Solved"
          ? "bg-primary/10 text-primary border-primary/20"
          : "bg-muted text-muted-foreground border-border"
      )}
    >
      {status}
    </Badge>
  );
}
