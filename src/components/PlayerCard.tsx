import Image from "next/image";
import type { Player } from "@/lib/types";
import { cn, getCountryFlag, teamColors, toCrore } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { IndianRupee, Trophy } from "lucide-react";

type PlayerCardProps = {
  player: Player;
  variant?: "default" | "compact";
  className?: string;
  currentBid?: number;
  winningBidder?: string | null;
};

const roleColors: { [key: string]: string } = {
  'Batsman': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  'Bowler': 'bg-red-500/10 text-red-500 border-red-500/20',
  'All-Rounder': 'bg-green-500/10 text-green-500 border-green-500/20',
  'Wicket-Keeper': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
};

export function PlayerCard({ player, variant = "default", className, currentBid, winningBidder }: PlayerCardProps) {
  const playerImage = PlaceHolderImages.find(p => p.id === player.imageId);
  const isCompact = variant === "compact";
  const teamColorClass = teamColors[player.team] || "text-foreground";

  return (
    <Card className={cn("overflow-hidden flex flex-col", className)}>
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
          <CardTitle className={cn("font-headline text-2xl", { "text-lg": isCompact })}>
            {player.name}
          </CardTitle>
          <CardDescription className={cn(teamColorClass, "font-bold", { "text-sm": isCompact })}>
            {player.team}
          </CardDescription>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <Badge variant="outline" className={cn(roleColors[player.role])}>
                {player.role}
            </Badge>
            <Badge variant="outline">{getCountryFlag(player.country)} {player.country}</Badge>
            <Badge variant="secondary">Age: {player.age}</Badge>
          </div>
        </div>
      </CardHeader>

      {!isCompact && <CardContent className="p-4 pt-0 text-sm text-muted-foreground flex-grow">
        <p>{player.description}</p>
      </CardContent>}
      
      {!isCompact && currentBid !== undefined && (
         <CardContent className="p-4 pt-0">
             <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-secondary rounded-lg">
                    <div className="text-sm text-muted-foreground">Current Bid</div>
                    <div className="text-2xl font-bold text-primary">{toCrore(currentBid)}</div>
                </div>
                 <div className="p-3 bg-secondary rounded-lg">
                    <div className="text-sm text-muted-foreground">Winning</div>
                    <div className="text-2xl font-bold truncate flex items-center justify-center gap-2">
                        <Trophy className="w-5 h-5 text-yellow-500" />
                        <span>{winningBidder || 'No one'}</span>
                    </div>
                </div>
            </div>
        </CardContent>
      )}

      <CardFooter className={cn("bg-secondary/50 p-4 flex justify-between mt-auto", { "p-3": isCompact, "flex-col items-start gap-2": isCompact })}>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <IndianRupee className="w-4 h-4 text-primary" />
          <span>Base Price:</span>
        </div>
        <span className={cn("font-bold text-lg text-primary", { "text-base": isCompact })}>
          {toCrore(player.basePrice)}
        </span>
      </CardFooter>
    </Card>
  );
}
