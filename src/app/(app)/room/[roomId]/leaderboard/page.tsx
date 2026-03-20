"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy } from "lucide-react";

const mockLeaderboard = [
  { rank: 1, name: 'Captain Cool', score: 12500, squadSummary: 'Balanced squad', photoURL: 'https://i.pravatar.cc/150?u=1' },
  { rank: 2, name: 'Hitman', score: 11950, squadSummary: 'Batting heavy', photoURL: 'https://i.pravatar.cc/150?u=2' },
  { rank: 3, name: 'Sir Jadeja', score: 11200, squadSummary: 'Strong all-rounders', photoURL: 'https://i.pravatar.cc/150?u=4' },
  { rank: 4, name: 'King Kohli', score: 10850, squadSummary: 'Top-order power', photoURL: 'https://i.pravatar.cc/150?u=3' },
];

export default function LeaderboardPage() {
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
        <CardDescription>Participants ranked by total squad fantasy points.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">Rank</TableHead>
              <TableHead>Player</TableHead>
              <TableHead>Squad Summary</TableHead>
              <TableHead className="text-right">Fantasy Points</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockLeaderboard.map((player) => (
              <TableRow key={player.rank} className="font-medium">
                <TableCell className="text-center">
                  <div className="flex items-center justify-center">
                    <Trophy className={`w-6 h-6 ${getTrophyColor(player.rank)}`} />
                    <span className="ml-2">{player.rank}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={player.photoURL} alt={player.name} />
                      <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{player.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{player.squadSummary}</Badge>
                </TableCell>
                <TableCell className="text-right font-semibold text-primary">
                  {player.score.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
