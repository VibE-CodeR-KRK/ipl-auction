"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Wallet, Shield } from "lucide-react";
import { firestore } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import type { RoomPlayer } from "@/lib/types";
import { toCrore } from "@/lib/utils";

export default function LeaderboardPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const [leaderboard, setLeaderboard] = useState<RoomPlayer[]>([]);

  useEffect(() => {
    if (!roomId) return;
    const playersRef = collection(firestore, `rooms/${roomId}/players`);
    const q = query(playersRef, orderBy("budget", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const playersArray = snapshot.docs.map(doc => doc.data() as RoomPlayer);
      setLeaderboard(playersArray);
    });

    return () => unsubscribe();
  }, [roomId]);

  const getTrophyColor = (rank: number) => {
    if (rank === 1) return "text-yellow-400";
    if (rank === 2) return "text-gray-400";
    if (rank === 3) return "text-yellow-600";
    return "text-muted-foreground";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Live Leaderboard</CardTitle>
        <CardDescription>Participants ranked by remaining budget.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Rank</TableHead>
              <TableHead>Player</TableHead>
              <TableHead className="text-center">Players Won</TableHead>
              <TableHead className="text-right">Budget Remaining</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leaderboard.map((player, index) => (
              <TableRow key={player.uid} className="font-medium">
                <TableCell>
                  <div className="flex items-center justify-center text-lg">
                    <Trophy className={`w-6 h-6 ${getTrophyColor(index + 1)}`} />
                    <span className="ml-2 font-bold">{index + 1}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={player.photoURL} alt={player.name} />
                      <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-semibold">{player.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-2">
                        <Shield className="w-5 h-5 text-primary" />
                        <span className="font-semibold">{player.squad?.length || 0}</span>
                    </div>
                </TableCell>
                <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2 text-green-500">
                        <Wallet className="w-5 h-5" />
                        <span className="font-semibold text-lg">{toCrore(player.budget)}</span>
                    </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
