import Image from "next/image";
import type { Player } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Shield, IndianRupee, User, Zap } from "lucide-react";

type PlayerCardProps = {
  player: Player;
  variant?: "default" | "compact";
  className?: string;
};

export function PlayerCard({ player, variant = "default", className }: PlayerCardProps) {
  const playerImage = PlaceHolderImages.find(p => p.id === player.imageId);
  const isCompact = variant === "compact";

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className={cn("flex flex-row items-start gap-4 p-4", { "p-3": isCompact })}>
        {playerImage && (
          <Image
            src={playerImage.imageUrl}
            alt={player.name}
            width={isCompact ? 64 : 80}
            height={isCompact ? 64 : 80}
            className="rounded-full border-2 border-primary"
            data-ai-hint={playerImage.imageHint}
          />
        )}
        <div className="flex-1">
          <CardTitle className={cn("font-headline", { "text-lg": isCompact })}>{player.name}</CardTitle>
          <CardDescription className={cn({ "text-sm": isCompact })}>{player.team}</CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="secondary">{player.role}</Badge>
            <Badge variant="secondary">Age: {player.age}</Badge>
          </div>
        </div>
      </CardHeader>

      {!isCompact && <CardContent className="p-4 pt-0">
        <p className="text-sm text-muted-foreground">{player.description}</p>
      </CardContent>}

      <CardFooter className={cn("bg-secondary/50 p-4 flex justify-between", { "p-3": isCompact, "flex-col items-start gap-2": isCompact })}>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <IndianRupee className="w-4 h-4 text-primary" />
          <span>Base Price:</span>
        </div>
        <span className={cn("font-bold text-lg text-primary", { "text-base": isCompact })}>
          ₹{player.basePrice.toLocaleString()} Lakh
        </span>
      </CardFooter>
    </Card>
  );
}
