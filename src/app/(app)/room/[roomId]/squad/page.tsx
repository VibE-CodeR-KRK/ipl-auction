"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PlayerCard } from "@/components/PlayerCard";
import { players as allPlayers } from "@/lib/players";
import type { Player } from "@/lib/types";

const mockSquad: Player[] = allPlayers.slice(0, 5); // Using first 5 players as mock squad
const totalBudget = 10000; // 100 Crore in Lakhs
const spent = mockSquad.reduce((acc, p) => acc + p.basePrice, 0);
const remaining = totalBudget - spent;

const composition = mockSquad.reduce((acc, player) => {
  if (player.role === "Wicket-Keeper") acc.wk++;
  if (player.role === "Batsman") acc.bat++;
  if (player.role === "All-Rounder") acc.ar++;
  if (player.role === "Bowler") acc.bwl++;
  return acc;
}, { wk: 0, bat: 0, ar: 0, bwl: 0 });

export default function MySquadPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">My Squad</CardTitle>
          <CardDescription>Your assembled team and remaining budget.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-secondary rounded-lg">
              <div className="text-sm text-muted-foreground">Players</div>
              <div className="text-2xl font-bold">{mockSquad.length}/25</div>
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <div className="text-sm text-muted-foreground">Budget Remaining</div>
              <div className="text-2xl font-bold text-green-500">₹{remaining.toLocaleString()} L</div>
            </div>
             <div className="p-4 bg-secondary rounded-lg">
              <div className="text-sm text-muted-foreground">Batsmen</div>
              <div className="text-2xl font-bold">{composition.bat}</div>
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <div className="text-sm text-muted-foreground">Bowlers</div>
              <div className="text-2xl font-bold">{composition.bwl}</div>
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <div className="text-sm text-muted-foreground">All-Rounders</div>
              <div className="text-2xl font-bold">{composition.ar}</div>
            </div>
             <div className="p-4 bg-secondary rounded-lg">
              <div className="text-sm text-muted-foreground">Wicket-Keepers</div>
              <div className="text-2xl font-bold">{composition.wk}</div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground">Rules: Min 15 players, max 25. Min 1 WK, 3 Batsmen, 2 All-Rounders, 3 Bowlers.</p>
        </CardFooter>
      </Card>

      <Separator />

      <div>
        <h3 className="text-xl font-headline font-bold mb-4">Purchased Players</h3>
        {mockSquad.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {mockSquad.map(player => (
              <PlayerCard key={player.id} player={player} variant="compact" />
            ))}
          </div>
        ) : (
          <Card className="flex items-center justify-center h-40">
            <p className="text-muted-foreground">You haven't purchased any players yet.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
