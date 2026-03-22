"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PlayerCard } from "@/components/PlayerCard";
import { players as allPlayers } from "@/lib/players";
import type { Player, RoomPlayer } from "@/lib/types";
import { firestore } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import { Wallet, Shield, Users } from "lucide-react";
import { toCrore } from "@/lib/utils";

export default function MySquadPage() {
  const { user } = useAuth();
  const { roomId } = useParams<{ roomId: string }>();
  const [myPlayer, setMyPlayer] = useState<RoomPlayer | null>(null);
  
  useEffect(() => {
    if (!roomId || !user) return;
    const playerRef = doc(firestore, `rooms/${roomId}/players/${user.uid}`);

    const unsubscribe = onSnapshot(playerRef, (doc) => {
      if (doc.exists()) {
        setMyPlayer(doc.data() as RoomPlayer);
      }
    });

    return () => unsubscribe();
  }, [roomId, user]);
  
  const squadPlayers = myPlayer?.squad?.map(squadPlayer => {
    const fullPlayer = allPlayers.find(p => p.id === squadPlayer.id);
    return { ...fullPlayer, ...squadPlayer };
  }) as (Player & { soldPrice: number })[] || [];
  
  const composition = squadPlayers.reduce((acc, player) => {
      if (!player.role) return acc;
      if (player.role === "Wicket-Keeper") acc.wk++;
      if (player.role === "Batsman") acc.bat++;
      if (player.role === "All-Rounder") acc.ar++;
      if (player.role === "Bowler") acc.bwl++;
      return acc;
    }, { wk: 0, bat: 0, ar: 0, bwl: 0 });

  if (!myPlayer) {
    return <div>Loading your squad...</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">My Squad Status</CardTitle>
          <CardDescription>Your assembled team and financial summary.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-secondary rounded-lg flex flex-col items-center justify-center gap-2">
                <Users className="w-8 h-8 text-primary"/>
                <div>
                    <div className="text-sm text-muted-foreground">Players</div>
                    <div className="text-2xl font-bold">{myPlayer.squad.length}/25</div>
                </div>
            </div>
            <div className="p-4 bg-secondary rounded-lg flex flex-col items-center justify-center gap-2">
                <Wallet className="w-8 h-8 text-green-500"/>
                <div>
                    <div className="text-sm text-muted-foreground">Budget Remaining</div>
                    <div className="text-2xl font-bold text-green-500">{toCrore(myPlayer.budget)}</div>
                </div>
            </div>
            <div className="p-4 bg-secondary rounded-lg flex flex-col items-center justify-center gap-2 col-span-2">
                 <Shield className="w-8 h-8 text-blue-500"/>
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
        </CardContent>
      </Card>

      <Separator />

      <div>
        <h3 className="text-xl font-headline font-bold mb-4">Purchased Players</h3>
        {squadPlayers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {squadPlayers.map(player => (
                <div key={player.id} className="relative">
                    <PlayerCard player={player} variant="compact" />
                    <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                        {toCrore(player.soldPrice)}
                    </div>
              </div>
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
