import { AlertTriangle, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ContainerStatus } from "@/lib/data";

export function StatusBadge({ status }: { status: ContainerStatus | string }) {
  switch (status) {
    case "In Transit":
      return <Badge variant="default">In Transit</Badge>;
    case "At Port":
      return <Badge variant="secondary">At Port</Badge>;
    case "Cleared":
      return <Badge variant="success">Cleared</Badge>;
    case "Delayed":
      return (
        <Badge variant="warning">
          <AlertTriangle size={11} /> Delayed
        </Badge>
      );
    case "Exception":
      return (
        <Badge variant="danger">
          <AlertCircle size={11} /> Exception
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

export function SeverityBadge({ severity }: { severity: string }) {
  switch (severity) {
    case "Critical":
      return <Badge variant="danger">Critical</Badge>;
    case "High":
      return <Badge variant="softWarning">High</Badge>;
    case "Medium":
      return <Badge variant="secondary">Medium</Badge>;
    default:
      return <Badge variant="outline">{severity}</Badge>;
  }
}

export function OutcomeBadge({ outcome }: { outcome: string }) {
  switch (outcome) {
    case "Success":
    case "Completed":
      return <Badge variant="success">{outcome}</Badge>;
    case "Pending":
    case "In Progress":
      return <Badge variant="secondary">{outcome}</Badge>;
    case "Failed":
      return <Badge variant="danger">Failed</Badge>;
    case "Flagged":
      return <Badge variant="default">Flagged</Badge>;
    default:
      return <Badge variant="outline">{outcome}</Badge>;
  }
}
