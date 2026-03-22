"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PlayerCard } from "@/components/PlayerCard";
import { players as allPlayers } from "@/lib/players";
import type { Player, Room, RoomPlayer } from "@/lib/types";
import { firestore } from "@/lib/firebase";
import { doc, onSnapshot, updateDoc, runTransaction, collection, setDoc, deleteField } from "firebase/firestore";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle, Pause, Play, Square } from "lucide-react";

// Custom hook to get the previous value
function usePrevious<T>(value: T) {
  const ref = useRef<T>();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}


export default function AuctionRoomPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const { user } = useAuth();
  const { toast } = useToast();

  const [room, setRoom] = useState<Room | null>(null);
  const [roomUsers, setRoomUsers] = useState<RoomPlayer[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  
  const prevRoom = usePrevious(room);

  const isHost = user?.uid === room?.hostId;
  const currentUserData = roomUsers.find(p => p.uid === user?.uid);

  // Effect to show sold/unsold toasts
  useEffect(() => {
    if (!prevRoom || !room || room === prevRoom) return;

    const prevPlayerId = prevRoom.currentPlayerId;
    const currentPlayerId = room.currentPlayerId;
    const auctionJustFinished = (prevRoom.status === 'auctioning' || prevRoom.status === 'paused') && room.status === 'finished';

    if (prevPlayerId && (prevPlayerId !== currentPlayerId || auctionJustFinished)) {
        const processedPlayer = allPlayers.find(p => p.id === prevPlayerId);
        if (!processedPlayer) return;

        const lastBid = prevRoom.currentBid;

        if (lastBid && lastBid.bidderId && lastBid.bidderName) {
            toast({
                title: `SOLD: ${processedPlayer.name}`,
                description: `To ${lastBid.bidderName} for ₹${lastBid.amount.toLocaleString()} Lakh`,
            });
        } else {
            toast({
                title: `UNSOLD: ${processedPlayer.name}`,
                description: "No bids were placed for this player.",
            });
        }
    }
  }, [room, prevRoom, toast]);

  // Subscribe to room data
  useEffect(() => {
    if (!roomId) return;
    const roomRef = doc(firestore, `rooms/${roomId}`);
    const unsubscribe = onSnapshot(roomRef, (doc) => {
      if (doc.exists()) {
        setRoom(doc.data() as Room);
      } else {
        toast({ variant: "destructive", title: "Room not found." });
        // redirect or handle
      }
    });
    return () => unsubscribe();
  }, [roomId, toast]);
  
  // Subscribe to players in the room
  useEffect(() => {
    if (!roomId) return;
    const playersRef = collection(firestore, `rooms/${roomId}/players`);
    const unsubscribe = onSnapshot(playersRef, (snapshot) => {
        const players = snapshot.docs.map(doc => doc.data() as RoomPlayer);
        setRoomUsers(players);
    });
    return () => unsubscribe();
  }, [roomId]);


  // Update current player based on room data
  useEffect(() => {
    if (room?.currentPlayerId) {
      const player = allPlayers.find(p => p.id === room.currentPlayerId);
      setCurrentPlayer(player || null);
    } else {
      setCurrentPlayer(null);
    }
  }, [room?.currentPlayerId]);
  
  const handleSellPlayer = useCallback(async () => {
    if (!isHost || !room || !roomId || room.status !== 'auctioning') return;
  
    const roomRef = doc(firestore, `rooms/${roomId}`);
    try {
      await runTransaction(firestore, async (transaction) => {
        const freshRoomDoc = await transaction.get(roomRef);
        if (!freshRoomDoc.exists()) throw "Room does not exist!";
        
        const currentData = freshRoomDoc.data() as Room;

        const timeRemaining = currentData.timerEnd ? currentData.timerEnd - Date.now() : 0;
        if (timeRemaining > 500) return; // Abort if timer isn't up
  
        const { currentBid, currentPlayerId, soldPlayers = {}, auctionTimerDuration } = currentData;
        let newAuctionQueue = [...currentData.auctionQueue];
        const playerSold = allPlayers.find(p => p.id === currentPlayerId);
  
        if (currentBid.bidderId && currentPlayerId && playerSold) {
          const winnerId = currentBid.bidderId;
          const winnerRef = doc(firestore, `rooms/${roomId}/players/${winnerId}`);
          const winnerDoc = await transaction.get(winnerRef);
          if(!winnerDoc.exists()) throw "Winner not found";

          const winnerData = winnerDoc.data() as RoomPlayer;
          const newBudget = winnerData.budget - currentBid.amount;
          
          const newSquadPlayer = {
            id: playerSold.id,
            name: playerSold.name,
            soldPrice: currentBid.amount,
          };
          const newSquad = [...(winnerData.squad || []), newSquadPlayer];
          transaction.update(winnerRef, { budget: newBudget, squad: newSquad });

          soldPlayers[currentPlayerId] = newSquadPlayer;
        }
  
        const nextPlayerId = newAuctionQueue.shift() || null;
  
        if (nextPlayerId) {
          const nextPlayer = allPlayers.find(p => p.id === nextPlayerId)!;
          transaction.update(roomRef, {
            auctionQueue: newAuctionQueue,
            currentPlayerId: nextPlayerId,
            currentBid: { amount: nextPlayer.basePrice, bidderId: null, bidderName: null },
            timerEnd: Date.now() + (auctionTimerDuration * 1000),
            soldPlayers
          });
        } else {
          transaction.update(roomRef, {
            status: 'finished',
            currentPlayerId: null,
            timerEnd: null,
            soldPlayers
          });
        }
      });
    } catch (error) {
      console.error("Transaction failed: ", error);
      toast({ variant: "destructive", title: "An error occurred while selling the player." });
    }
  }, [isHost, room, roomId, toast]);
  
  // Timer logic
  useEffect(() => {
    if (room?.status === 'paused' && room.remainingTimeOnPause !== null && room.remainingTimeOnPause !== undefined) {
      setTimeLeft(Math.round(room.remainingTimeOnPause / 1000));
      return;
    }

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
  }, [room?.timerEnd, room?.status, isHost, handleSellPlayer, room?.remainingTimeOnPause]);


  const handleToggleReady = async () => {
    if (!user || !roomId) return;
    const playerRef = doc(firestore, `rooms/${roomId}/players/${user.uid}`);
    if (currentUserData) {
        await updateDoc(playerRef, { isReady: !currentUserData.isReady });
    }
  };
  
  const handleStartAuction = async () => {
    if (!isHost || !roomId || !room) return;
    
    const playerIds = allPlayers.map(p => p.id);
    const shuffledIds = playerIds.sort(() => 0.5 - Math.random());
    const firstPlayerId = shuffledIds.shift();
    const firstPlayer = allPlayers.find(p => p.id === firstPlayerId)!;

    const roomRef = doc(firestore, `rooms/${roomId}`);
    await updateDoc(roomRef, { 
        status: 'auctioning',
        auctionQueue: shuffledIds,
        currentPlayerId: firstPlayer.id,
        currentBid: {
            amount: firstPlayer.basePrice,
            bidderId: null,
            bidderName: null
        },
        timerEnd: Date.now() + (room.auctionTimerDuration * 1000)
    });
  };

  const handlePlaceBid = async () => {
    if (!user || !roomId || !room || !currentPlayer || timeLeft <= 0 || !currentUserData || room.status === 'paused') return;

    const newBidAmount = room.currentBid.amount + 5;

    if (currentUserData.budget < newBidAmount) {
        toast({ variant: "destructive", title: "Not enough budget", description: "You cannot bid more than your remaining budget." });
        return;
    }

    const roomRef = doc(firestore, `rooms/${roomId}`);
    await updateDoc(roomRef, {
        currentBid: {
            amount: newBidAmount,
            bidderId: user.uid,
            bidderName: currentUserData.name
        },
        timerEnd: Date.now() + (room.auctionTimerDuration * 1000),
    });
  };

  const handlePauseAuction = async () => {
    if (!isHost || !room || !roomId || room.status !== 'auctioning' || !room.timerEnd) return;
    const roomRef = doc(firestore, `rooms/${roomId}`);
    const remaining = room.timerEnd - Date.now();
    await updateDoc(roomRef, {
        status: 'paused',
        remainingTimeOnPause: remaining > 0 ? remaining : 0,
        timerEnd: deleteField(),
    });
  };

  const handleResumeAuction = async () => {
    if (!isHost || !room || !roomId || room.status !== 'paused') return;
    const roomRef = doc(firestore, `rooms/${roomId}`);
    await updateDoc(roomRef, {
        status: 'auctioning',
        timerEnd: Date.now() + (room.remainingTimeOnPause || room.auctionTimerDuration * 1000),
        remainingTimeOnPause: deleteField(),
    });
  };

  const handleEndAuction = async () => {
      if (!isHost || !roomId) return;
      const roomRef = doc(firestore, `rooms/${roomId}`);
      await updateDoc(roomRef, {
          status: 'finished'
      });
  };


  if (!room || !user || !currentUserData) {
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
              {currentUserData?.isReady ? "Set as Not Ready" : "Set as Ready"}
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

  if ((room.status === 'auctioning' || room.status === 'paused') && currentPlayer) {
    const highestBidderName = room.currentBid?.bidderName;
    const canAffordNextBid = currentUserData.budget >= room.currentBid.amount + 5;
    return (
      <div className="space-y-6 relative">
        {room.status === 'paused' && (
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg">
                <div className="text-4xl font-bold font-headline flex items-center gap-4"><Pause/> AUCTION PAUSED</div>
            </div>
        )}
        {isHost && (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Host Controls</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {room.status === 'auctioning' && (
                        <Button onClick={handlePauseAuction} variant="outline" size="sm"><Pause className="mr-2"/> Pause</Button>
                    )}
                    {room.status === 'paused' && (
                        <Button onClick={handleResumeAuction} variant="outline" size="sm"><Play className="mr-2"/> Resume</Button>
                    )}
                    {(room.status === 'auctioning' || room.status === 'paused') && (
                        <Button onClick={handleEndAuction} variant="destructive" size="sm"><Square className="mr-2"/> End Auction</Button>
                    )}
                </CardContent>
            </Card>
        )}
        <PlayerCard player={currentPlayer} />
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Live Bidding</CardTitle>
            <CardDescription>Players remaining in auction: {room.auctionQueue.length + 1}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <div className="text-6xl font-bold text-primary font-mono tabular-nums">{timeLeft}s</div>
            <Progress value={(timeLeft/ (room.auctionTimerDuration || 15)) * 100} className="w-full h-3" />
            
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
            <Button className="w-full font-bold text-lg py-6" onClick={handlePlaceBid} disabled={timeLeft === 0 || room.currentBid.bidderId === user.uid || !canAffordNextBid || room.status === 'paused'}>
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
