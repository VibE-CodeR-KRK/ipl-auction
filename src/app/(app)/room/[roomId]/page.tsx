"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PlayerCard } from "@/components/PlayerCard";
import { players as allPlayers } from "@/lib/players";
import type { Player, Room, RoomPlayer } from "@/lib/types";
import { firestore } from "@/lib/firebase";
import { doc, onSnapshot, updateDoc, runTransaction, collection, arrayUnion, arrayRemove } from "firebase/firestore";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle, Square, SkipForward } from "lucide-react";
import { toCrore } from "@/lib/utils";

const bidIncrements = [25, 50, 75, 100]; // In Lakhs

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
  const [isSelling, setIsSelling] = useState(false);
  
  const prevRoom = usePrevious(room);

  const isHost = user?.uid === room?.hostId;
  const currentUserData = roomUsers.find(p => p.uid === user?.uid);
  const hasBids = !!room?.currentBid.bidderId;
  const hasVotedToEnd = room?.endAuctionVotes?.includes(user?.uid || '') || false;

  // Effect to show sold/unsold toasts and check for all skips
  useEffect(() => {
    if (!prevRoom || !room || room === prevRoom) return;

    // Toast for sold/unsold
    const prevPlayerId = prevRoom.currentPlayerId;
    const currentPlayerId = room.currentPlayerId;
    const auctionJustFinished = prevRoom.status === 'auctioning' && room.status === 'finished';

    if (prevPlayerId && (prevPlayerId !== currentPlayerId || auctionJustFinished)) {
        const processedPlayer = allPlayers.find(p => p.id === prevPlayerId);
        if (!processedPlayer) return;

        const lastBid = prevRoom.currentBid;

        if (lastBid && lastBid.bidderId && lastBid.bidderName) {
            toast({
                title: `SOLD: ${processedPlayer.name}`,
                description: `To ${lastBid.bidderName} for ${toCrore(lastBid.amount)}`,
            });
        } else {
            toast({
                title: `UNSOLD: ${processedPlayer.name}`,
                description: "No bids were placed for this player.",
            });
        }
    }

    // Check if all players skipped
    const allSkipped = roomUsers.length > 0 && roomUsers.every(p => room.skippedBy?.includes(p.uid));
    if (isHost && !isSelling && room.status === 'auctioning' && allSkipped && !hasBids) {
        setIsSelling(true);
        handleSellPlayer(true).finally(() => setIsSelling(false));
    }

  }, [room, prevRoom, toast, roomUsers, isHost, hasBids, isSelling]);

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

  // Effect to check if all players voted to end the auction
  useEffect(() => {
    if (!isHost || !room || room.status !== 'auctioning' || !roomUsers.length) return;

    const allVotedToEnd = roomUsers.length > 0 && roomUsers.every(p => room.endAuctionVotes?.includes(p.uid));
    if (allVotedToEnd) {
        const roomRef = doc(firestore, `rooms/${roomId}`);
        updateDoc(roomRef, { status: 'finished' });
    }
  }, [isHost, room?.endAuctionVotes, roomUsers, room?.status, roomId]);

  
  const handleSellPlayer = useCallback(async (forceSell: boolean = false) => {
    if (!isHost || !room || !roomId || room.status !== 'auctioning') return;
  
    const roomRef = doc(firestore, `rooms/${roomId}`);
    try {
      await runTransaction(firestore, async (transaction) => {
        const freshRoomDoc = await transaction.get(roomRef);
        if (!freshRoomDoc.exists()) throw "Room does not exist!";
        
        const currentData = freshRoomDoc.data() as Room;

        if (!forceSell) {
          const timeRemaining = currentData.timerEnd ? currentData.timerEnd - Date.now() : 0;
          if (timeRemaining > 500) return; // Abort if timer isn't up
        }
  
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
            soldPlayers,
            skippedBy: []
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
        if (isHost && !isSelling) {
            setIsSelling(true);
            handleSellPlayer().finally(() => setIsSelling(false));
        }
      }
    }, 250);

    return () => clearInterval(interval);
  }, [room?.timerEnd, room?.status, isHost, handleSellPlayer, isSelling]);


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
        timerEnd: Date.now() + (room.auctionTimerDuration * 1000),
        skippedBy: [],
        endAuctionVotes: []
    });
  };

  const handlePlaceBid = async (incrementInLakhs: number) => {
    if (!user || !roomId || !room || !currentPlayer || timeLeft <= 0 || !currentUserData) return;

    const newBidAmount = room.currentBid.amount + incrementInLakhs;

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
        skippedBy: arrayRemove(user.uid)
    });
  };
  
  const handleSkip = async () => {
      if (!user || !roomId || !room || room.status !== 'auctioning' || room.skippedBy?.includes(user.uid) || hasBids) return;
      const roomRef = doc(firestore, `rooms/${roomId}`);
      await updateDoc(roomRef, {
          skippedBy: arrayUnion(user.uid)
      });
  };

  const handleVoteToEnd = async () => {
    if (!user || !roomId || !room || room.status !== 'auctioning' || hasVotedToEnd) return;
    const roomRef = doc(firestore, `rooms/${roomId}`);
    await updateDoc(roomRef, {
        endAuctionVotes: arrayUnion(user.uid)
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

  if (room.status === 'auctioning' && currentPlayer) {
    const isMyBid = room.currentBid.bidderId === user.uid;
    const hasSkipped = room.skippedBy?.includes(user.uid);
    const skipButtonDisabled = timeLeft === 0 || hasSkipped || hasBids;

    const getSkipButtonText = () => {
        if (hasBids) return "Bidding has started";
        if (hasSkipped) return "You have skipped";
        return "Skip Player";
    };

    return (
      <div className="space-y-6 relative">
        <PlayerCard 
            player={currentPlayer} 
            currentBid={room.currentBid.amount}
            winningBidder={room.currentBid.bidderName}
        />
        
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="font-headline">Live Bidding</CardTitle>
            <CardDescription>Players remaining: {room.auctionQueue.length + 1}</CardDescription>
            <div className="text-6xl font-bold text-primary font-mono tabular-nums pt-2">{timeLeft}s</div>
            <Progress value={(timeLeft/ (room.auctionTimerDuration || 15)) * 100} className="w-full h-3" />
          </CardHeader>
          <CardContent>
             <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-2">
                {bidIncrements.map(inc => {
                    const newAmount = room.currentBid.amount + inc;
                    const canAfford = currentUserData.budget >= newAmount;
                    const isDisabled = timeLeft === 0 || isMyBid || !canAfford;
                    return (
                        <Button 
                            key={inc}
                            variant="outline"
                            className="h-16 flex flex-col"
                            onClick={() => handlePlaceBid(inc)}
                            disabled={isDisabled}
                        >
                            <span className="font-bold text-lg">+ {toCrore(inc)}</span>
                            <span className="text-muted-foreground text-xs">{toCrore(newAmount)}</span>
                        </Button>
                    )
                })}
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button variant="ghost" onClick={handleSkip} disabled={skipButtonDisabled}>
                <SkipForward className="mr-2"/>
                {getSkipButtonText()}
            </Button>
            <p className="text-sm text-muted-foreground">{room.skippedBy?.length || 0} / {roomUsers.length} players have skipped</p>
          </CardFooter>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-lg">End Auction</CardTitle>
                <CardDescription>The auction will end when all players vote to stop.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={handleVoteToEnd} disabled={hasVotedToEnd} variant="destructive" size="sm">
                    <Square className="mr-2"/>
                    {hasVotedToEnd ? "Voted to End" : "Vote to End Auction"}
                </Button>
            </CardContent>
            <CardFooter>
                <p className="text-sm text-muted-foreground">{room.endAuctionVotes?.length || 0} / {roomUsers.length} players have voted to end.</p>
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
