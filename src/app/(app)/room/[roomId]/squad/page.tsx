"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlayerCard } from "@/components/PlayerCard";
import { players as allPlayers } from "@/lib/players";
import type { Player, RoomPlayer } from "@/lib/types";
import { firestore } from "@/lib/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { Wallet, Shield, Users } from "lucide-react";
import { toCrore } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function SquadsPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const [roomPlayers, setRoomPlayers] = useState<RoomPlayer[]>([]);

  useEffect(() => {
    if (!roomId) return;
    const playersRef = collection(firestore, `rooms/${roomId}/players`);

    const unsubscribe = onSnapshot(playersRef, (snapshot) => {
      const playersData = snapshot.docs.map(doc => doc.data() as RoomPlayer);
      setRoomPlayers(playersData);
    });

    return () => unsubscribe();
  }, [roomId]);

  if (roomPlayers.length === 0) {
    return <div>Loading squads...</div>;
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">All Squads</CardTitle>
          <CardDescription>An overview of every participant's team and budget.</CardDescription>
        </CardHeader>
      </Card>

      {roomPlayers.map((player) => {
        const squadPlayers = player.squad?.map(squadPlayer => {
          const fullPlayer = allPlayers.find(p => p.id === squadPlayer.id);
          return { ...fullPlayer, ...squadPlayer };
        }) as (Player & { soldPrice: number })[] || [];

        const composition = squadPlayers.reduce((acc, p) => {
          if (!p.role) return acc;
          if (p.role === "Wicket-Keeper") acc.wk++;
          if (p.role === "Batsman") acc.bat++;
          if (p.role === "All-Rounder") acc.ar++;
          if (p.role === "Bowler") acc.bwl++;
          return acc;
        }, { wk: 0, bat: 0, ar: 0, bwl: 0 });

        return (
          <Card key={player.uid} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={player.photoURL} alt={player.name} />
                  <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="font-headline text-xl">{player.name}</CardTitle>
                  <CardDescription>Team overview and players purchased.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-secondary rounded-lg flex flex-col items-center justify-center gap-2">
                  <Users className="w-8 h-8 text-primary" />
                  <div>
                    <div className="text-sm text-muted-foreground">Players</div>
                    <div className="text-2xl font-bold">{player.squad.length}/25</div>
                  </div>
                </div>
                <div className="p-4 bg-secondary rounded-lg flex flex-col items-center justify-center gap-2">
                  <Wallet className="w-8 h-8 text-green-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Budget Remaining</div>
                    <div className="text-2xl font-bold text-green-500">{toCrore(player.budget)}</div>
                  </div>
                </div>
                <div className="p-4 bg-secondary rounded-lg flex flex-col items-center justify-center gap-2 col-span-2">
                  <Shield className="w-8 h-8 text-blue-500" />
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Batsmen</div>
                      <div className="text-2xl font-bold">{composition.bat}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Bowlers</div>
                      <div className="text-2xl font-bold">{composition.bwl}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">All-Rounders</div>
                      <div className="text-2xl font-bold">{composition.ar}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Wicket-Keepers</div>
                      <div className="text-2xl font-bold">{composition.wk}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-2 text-foreground/80">Purchased Players</h4>
                {squadPlayers.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {squadPlayers.map(p => (
                      <div key={p.id} className="relative">
                        <PlayerCard player={p} variant="compact" />
                        <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                          {toCrore(p.soldPrice)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-24 rounded-lg bg-secondary">
                    <p className="text-muted-foreground">No players purchased yet.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
