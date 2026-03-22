"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PlayerCard } from "@/components/PlayerCard";
import { players as allPlayers } from "@/lib/players";
import type { Player, Room, RoomPlayer } from "@/lib/types";
import { database } from "@/lib/firebase";
import { ref, onValue, update, runTransaction } from "firebase/database";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle } from "lucide-react";


export default function AuctionRoomPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const { user } = useAuth();
  const { toast } = useToast();

  const [room, setRoom] = useState<Room | null>(null);
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);

  const isHost = user?.uid === room?.hostId;
  const roomUsers = room?.players ? Object.values(room.players) : [];

  // Subscribe to room data from Realtime Database
  useEffect(() => {
    if (!roomId) return;
    const roomRef = ref(database, `rooms/${roomId}`);
    const unsubscribe = onValue(roomRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setRoom(data);
      } else {
        toast({ variant: "destructive", title: "Room not found." });
        // redirect or handle
      }
    });

    return () => unsubscribe();
  }, [roomId, toast]);

  // Update current player based on room data
  useEffect(() => {
    if (room?.currentPlayerId) {
      const player = allPlayers.find(p => p.id === room.currentPlayerId);
      setCurrentPlayer(player || null);
    } else {
      setCurrentPlayer(null);
    }
  }, [room?.currentPlayerId]);
  
  // Timer logic
  const handleSellPlayer = useCallback(async () => {
    if (!isHost || !room || !roomId || room.status !== 'auctioning') return;
  
    const roomRef = ref(database, `rooms/${roomId}`);
    try {
      await runTransaction(roomRef, (currentData: Room | null) => {
        if (!currentData) return;
  
        const timeRemaining = currentData.timerEnd ? currentData.timerEnd - Date.now() : 0;
        if (timeRemaining > 500) return; // Abort if timer isn't up
  
        const { currentBid, currentPlayerId, players, soldPlayers = {} } = currentData;
        let newAuctionQueue = [...currentData.auctionQueue];
        const playerSold = allPlayers.find(p => p.id === currentPlayerId);
  
        if (currentBid.bidderId && currentPlayerId && playerSold) {
          const winnerId = currentBid.bidderId;
          const winner = players[winnerId];
          winner.budget -= currentBid.amount;
          if (!winner.squad) winner.squad = [];
          
          const newSquadPlayer = {
            id: playerSold.id,
            name: playerSold.name,
            soldPrice: currentBid.amount,
          };
          winner.squad.push(newSquadPlayer);
          soldPlayers[currentPlayerId] = newSquadPlayer;
        }
  
        const nextPlayerId = newAuctionQueue.shift() || null;
  
        if (nextPlayerId) {
          const nextPlayer = allPlayers.find(p => p.id === nextPlayerId)!;
          return {
            ...currentData,
            auctionQueue: newAuctionQueue,
            currentPlayerId: nextPlayerId,
            currentBid: { amount: nextPlayer.basePrice, bidderId: null, bidderName: null },
            timerEnd: Date.now() + 15000,
            players,
            soldPlayers,
          };
        } else {
          return {
            ...currentData,
            status: 'finished',
            currentPlayerId: null,
            timerEnd: null,
            players,
            soldPlayers,
          };
        }
      });
    } catch (error) {
      console.error("Transaction failed: ", error);
      toast({ variant: "destructive", title: "An error occurred while selling the player." });
    }
  }, [isHost, room, roomId, toast]);
  
  useEffect(() => {
    if (room?.status !== 'auctioning' || !room.timerEnd) {
      setTimeLeft(0);
      return;
    }

    const interval = setInterval(() => {
      const now = Date.now();
      const ends = room.timerEnd!;
      const secondsLeft = Math.round((ends - now) / 1000);
      
      if (secondsLeft > 0) {
        setTimeLeft(secondsLeft);
      } else {
        setTimeLeft(0);
        clearInterval(interval);
        if (isHost) {
            handleSellPlayer();
        }
      }
    }, 250);

    return () => clearInterval(interval);
  }, [room?.timerEnd, room?.status, isHost, handleSellPlayer]);


  const handleToggleReady = async () => {
    if (!user || !roomId) return;
    const playerRef = ref(database, `rooms/${roomId}/players/${user.uid}`);
    const currentUser = room?.players[user.uid];
    if (currentUser) {
        await update(playerRef, { isReady: !currentUser.isReady });
    }
  };
  
  const handleStartAuction = async () => {
    if (!isHost || !roomId) return;
    
    // Shuffle all players
    const playerIds = allPlayers.map(p => p.id);
    const shuffledIds = playerIds.sort(() => 0.5 - Math.random());
    const firstPlayerId = shuffledIds.shift();
    const firstPlayer = allPlayers.find(p => p.id === firstPlayerId)!;

    const roomRef = ref(database, `rooms/${roomId}`);
    await update(roomRef, { 
        status: 'auctioning',
        auctionQueue: shuffledIds,
        currentPlayerId: firstPlayer.id,
        currentBid: {
            amount: firstPlayer.basePrice,
            bidderId: null,
            bidderName: null
        },
        timerEnd: Date.now() + 15000
    });
  };

  const handlePlaceBid = async () => {
    if (!user || !roomId || !room || !currentPlayer || timeLeft <= 0) return;

    const newBidAmount = room.currentBid.amount + 5;
    const currentUserData = room.players[user.uid];

    if (currentUserData.budget < newBidAmount) {
        toast({ variant: "destructive", title: "Not enough budget", description: "You cannot bid more than your remaining budget." });
        return;
    }

    const roomRef = ref(database, `rooms/${roomId}`);
    await update(roomRef, {
        currentBid: {
            amount: newBidAmount,
            bidderId: user.uid,
            bidderName: user.displayName
        },
        timerEnd: Date.now() + 15000,
    });
  };


  if (!room || !user) {
    return <div className="flex items-center justify-center h-full"><p>Loading Room...</p></div>;
  }


  if (room.status === 'waiting') {
    const allReady = roomUsers.length > 1 && roomUsers.every(u => u.isReady);
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Room Lobby</CardTitle>
          <CardDescription>The auction will begin when all players are ready. You need at least 2 players to start.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {roomUsers.map(u => (
            <div key={u.uid} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={u.photoURL} />
                  <AvatarFallback>{u.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{u.name} {u.uid === room.hostId && '(Host)'}</span>
              </div>
              <Badge variant={u.isReady ? "default" : "outline"}  className={u.isReady ? "border-green-500 text-green-500" : ""}>
                {u.isReady ? <CheckCircle className="mr-2"/> : <XCircle className="mr-2"/>}
                {u.isReady ? 'Ready' : 'Not Ready'}
              </Badge>
            </div>
          ))}
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-4">
          <Button className="w-full sm:w-auto" onClick={handleToggleReady}>
              {room.players[user.uid]?.isReady ? "Set as Not Ready" : "Set as Ready"}
          </Button>
          {isHost && (
            <Button className="w-full sm:w-auto" disabled={!allReady} onClick={handleStartAuction}>
              Start Auction
            </Button>
          )}
        </CardFooter>
      </Card>
    );
  }

  if (room.status === 'auctioning' && currentPlayer) {
    const highestBidderName = room.currentBid?.bidderName;
    const canAffordNextBid = room.players[user.uid].budget >= room.currentBid.amount + 5;
    return (
      <div className="space-y-6">
        <PlayerCard player={currentPlayer} />
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Live Bidding</CardTitle>
            <CardDescription>Players remaining in auction: {room.auctionQueue.length + 1}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <div className="text-6xl font-bold text-primary font-mono tabular-nums">{timeLeft}s</div>
            <Progress value={(timeLeft/15) * 100} className="w-full h-3" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-secondary rounded-lg">
                <div className="text-sm text-muted-foreground">Current Bid</div>
                <div className="text-3xl font-bold">₹{room.currentBid?.amount.toLocaleString()} Lakh</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg">
                <div className="text-sm text-muted-foreground">Highest Bidder</div>
                <div className="text-3xl font-bold truncate">{highestBidderName || 'No bids yet'}</div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full font-bold text-lg py-6" onClick={handlePlaceBid} disabled={timeLeft === 0 || room.currentBid.bidderId === user.uid || !canAffordNextBid}>
              {room.currentBid.bidderId === user.uid 
                ? "You are the highest bidder" 
                : `Place Bid (₹${(room.currentBid.amount + 5).toLocaleString()} Lakh)`
              }
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }
  
  if (room.status === 'finished') {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Auction Finished!</CardTitle>
                <CardDescription>The auction is complete. Check out the final squads and leaderboard.</CardDescription>
            </CardHeader>
            <CardContent>
                <p>Thanks for playing!</p>
            </CardContent>
        </Card>
    );
  }

  return <div>Loading auction...</div>;
}
