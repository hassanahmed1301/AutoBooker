import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuickActionButtonProps {
  icon: LucideIcon;
  label: string;
  description?: string;
  onClick?: () => void;
  variant?: "default" | "outline";
  className?: string;
}

export function QuickActionButton({
  icon: Icon,
  label,
  description,
  onClick,
  variant = "outline",
  className,
}: QuickActionButtonProps) {
  return (
    <Button
      variant={variant}
      className={cn("h-auto p-4 flex-col gap-2 hover-elevate", className)}
      onClick={onClick}
      data-testid={`button-quick-action-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <Icon className="h-6 w-6" />
      <div className="flex flex-col gap-0.5">
        <span className="font-medium">{label}</span>
        {description && (
          <span className="text-xs text-muted-foreground font-normal">{description}</span>
        )}
      </div>
    </Button>
  );
}
