import { LayoutGrid, LayoutList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ViewToggleProps {
  view: "grid" | "tile";
  onViewChange: (view: "grid" | "tile") => void;
}

export const ViewToggle = ({ view, onViewChange }: ViewToggleProps) => {
  return (
    <div className="flex items-center gap-1 bg-muted p-1 rounded-lg">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewChange("grid")}
        className={cn(
          "gap-2 transition-all",
          view === "grid" && "bg-background shadow-sm"
        )}
      >
        <LayoutGrid className="h-4 w-4" />
        Grid
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewChange("tile")}
        className={cn(
          "gap-2 transition-all",
          view === "tile" && "bg-background shadow-sm"
        )}
      >
        <LayoutList className="h-4 w-4" />
        Tiles
      </Button>
    </div>
  );
};