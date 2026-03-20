"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PlayerCard } from "@/components/PlayerCard";
import { players as allPlayers } from "@/lib/players";
import type { Player, RoomUser } from "@/lib/types";

const mockUsers: RoomUser[] = [
  { uid: '1', displayName: 'Captain Cool', photoURL: 'https://i.pravatar.cc/150?u=1', isReady: true },
  { uid: '2', displayName: 'Hitman', photoURL: 'https://i.pravatar.cc/150?u=2', isReady: true },
  { uid: '3', displayName: 'King Kohli', photoURL: 'https://i.pravatar.cc/150?u=3', isReady: false },
  { uid: '4', displayName: 'Sir Jadeja', photoURL: 'https://i.pravatar.cc/150?u=4', isReady: true },
];


export default function AuctionRoomPage() {
  const [roomState, setRoomState] = useState<'lobby' | 'auction'>('lobby');
  const [users, setUsers] = useState(mockUsers);
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(allPlayers[0]);
  const [currentBid, setCurrentBid] = useState(allPlayers[0].basePrice);
  const [currentBidder, setCurrentBidder] = useState<string | null>(null);
  const [timer, setTimer] = useState(15);

  const isHost = true; // Mocking host status

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (roomState === 'auction' && timer > 0) {
      interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
    } else if (roomState === 'auction' && timer === 0) {
      // Handle auction end for current player
    }
    return () => clearInterval(interval);
  }, [roomState, timer]);

  if (roomState === 'lobby') {
    const allReady = users.every(u => u.isReady);
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Room Lobby</CardTitle>
          <CardDescription>The auction will begin when all players are ready.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {users.map(user => (
            <div key={user.uid} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={user.photoURL} />
                  <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{user.displayName}</span>
              </div>
              <Badge variant={user.isReady ? "default" : "destructive"} className="bg-green-500/20 text-green-500 border-green-500/50 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/30">
                {user.isReady ? 'Ready' : 'Not Ready'}
              </Badge>
            </div>
          ))}
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-4">
          <Button className="w-full sm:w-auto" onClick={() => {
            // Mock toggling ready state
            const currentUser = users.find(u => u.uid === '3');
            if(currentUser) currentUser.isReady = !currentUser.isReady;
            setUsers([...users]);
          }}>Toggle Ready Status</Button>
          {isHost && (
            <Button className="w-full sm:w-auto" disabled={!allReady} onClick={() => setRoomState('auction')}>
              Start Auction
            </Button>
          )}
        </CardFooter>
      </Card>
    );
  }

  if (roomState === 'auction' && currentPlayer) {
    return (
      <div className="space-y-6">
        <PlayerCard player={currentPlayer} />
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Live Bidding</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <div className="text-6xl font-bold text-primary font-mono">{timer}s</div>
            <Progress value={(timer/15) * 100} className="w-full" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-secondary rounded-lg">
                <div className="text-sm text-muted-foreground">Current Bid</div>
                <div className="text-3xl font-bold">₹{currentBid.toLocaleString()} Lakh</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg">
                <div className="text-sm text-muted-foreground">Highest Bidder</div>
                <div className="text-3xl font-bold truncate">{currentBidder || 'No bids yet'}</div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full font-bold text-lg py-6" onClick={() => {
              setCurrentBid(b => b + 5);
              setCurrentBidder('You');
              setTimer(15);
            }}>
              Place Bid (₹{(currentBid + 5).toLocaleString()} Lakh)
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return null;
}
