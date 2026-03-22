"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PlayerCard } from "@/components/PlayerCard";
import { players as allPlayers } from "@/lib/players";
import type { Player, RoomUser, Room } from "@/lib/types";
import { firestore } from "@/lib/firebase";
import { doc, onSnapshot, collection, updateDoc, serverTimestamp, Timestamp } from "firebase/firestore";
import { useAuth } from "@/hooks/useAuth";
import { setDoc } from "firebase/firestore";


export default function AuctionRoomPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const { user } = useAuth();

  const [room, setRoom] = useState<Room | null>(null);
  const [users, setUsers] = useState<RoomUser[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
  const [timer, setTimer] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  const isHost = user?.uid === room?.hostId;

  // Subscribe to room data
  useEffect(() => {
    if (!roomId) return;
    const roomRef = doc(firestore, "rooms", roomId);
    const unsubscribe = onSnapshot(roomRef, (doc) => {
      if (doc.exists()) {
        setRoom({ id: doc.id, ...doc.data() } as Room);
      } else {
        // Handle room not found
        console.error("Room not found");
      }
    });
    return () => unsubscribe();
  }, [roomId]);

  // Subscribe to users in the room
  useEffect(() => {
    if (!roomId) return;
    const usersRef = collection(firestore, "rooms", roomId, "users");
    const unsubscribe = onSnapshot(usersRef, (snapshot) => {
      const usersData = snapshot.docs.map(doc => ({ uid: doc.id, ...doc.data() } as RoomUser));
      setUsers(usersData);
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
  
  // Timer logic
  useEffect(() => {
    if (room?.status !== 'auction' || !room.timerEndsAt) {
      setTimeLeft(0);
      return;
    }

    const interval = setInterval(() => {
      const now = Date.now();
      const ends = (room.timerEndsAt as Timestamp).toMillis();
      const secondsLeft = Math.round((ends - now) / 1000);
      
      if (secondsLeft > 0) {
        setTimeLeft(secondsLeft);
      } else {
        setTimeLeft(0);
        clearInterval(interval);
        // Handle timer end (e.g., sell player)
      }
    }, 500);

    return () => clearInterval(interval);
  }, [room?.timerEndsAt, room?.status]);

  const handleToggleReady = async () => {
    if (!user || !roomId) return;
    const userRef = doc(firestore, "rooms", roomId, "users", user.uid);
    const currentUser = users.find(u => u.uid === user.uid);
    await updateDoc(userRef, { isReady: !currentUser?.isReady });
  };
  
  const handleStartAuction = async () => {
    if (!isHost || !roomId) return;
    // Simple logic: start with the first player not yet auctioned
    const firstPlayer = allPlayers[0];
    const roomRef = doc(firestore, "rooms", roomId);
    await updateDoc(roomRef, { 
        status: 'auction',
        currentPlayerId: firstPlayer.id,
        currentBid: firstPlayer.basePrice,
        currentBidderId: null,
        timerEndsAt: Timestamp.fromMillis(Date.now() + 15000)
    });
  };

  const handlePlaceBid = async () => {
    if (!user || !roomId || !room || !currentPlayer) return;

    const newBid = (room.currentBid || currentPlayer.basePrice) + 5;
    
    // Basic check if user can afford it
    const currentUserData = users.find(u => u.uid === user.uid);
    if(currentUserData && currentUserData.budget < newBid) {
        // Maybe show a toast
        console.log("Not enough budget");
        return;
    }

    const roomRef = doc(firestore, "rooms", roomId);
    await updateDoc(roomRef, {
        currentBid: newBid,
        currentBidderId: user.uid,
        timerEndsAt: Timestamp.fromMillis(Date.now() + 15000),
    });
  };


  if (!room) {
    return <div>Loading room...</div>;
  }


  if (room.status === 'lobby') {
    const allReady = users.length > 0 && users.every(u => u.isReady);
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Room Lobby</CardTitle>
          <CardDescription>The auction will begin when all players are ready.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {users.map(u => (
            <div key={u.uid} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={u.photoURL} />
                  <AvatarFallback>{u.displayName.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{u.displayName}</span>
              </div>
              <Badge variant={u.isReady ? "default" : "destructive"}  className={u.isReady ? "bg-green-500/20 text-green-500 border-green-500/50 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/30" : ""}>
                {u.isReady ? 'Ready' : 'Not Ready'}
              </Badge>
            </div>
          ))}
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-4">
          <Button className="w-full sm:w-auto" onClick={handleToggleReady}>
              {users.find(u => u.uid === user?.uid)?.isReady ? "Set as Not Ready" : "Set as Ready"}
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

  if (room.status === 'auction' && currentPlayer) {
    const highestBidder = users.find(u => u.uid === room.currentBidderId)?.displayName;
    return (
      <div className="space-y-6">
        <PlayerCard player={currentPlayer} />
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Live Bidding</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <div className="text-6xl font-bold text-primary font-mono">{timeLeft}s</div>
            <Progress value={(timeLeft/15) * 100} className="w-full" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-secondary rounded-lg">
                <div className="text-sm text-muted-foreground">Current Bid</div>
                <div className="text-3xl font-bold">₹{room.currentBid?.toLocaleString()} Lakh</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg">
                <div className="text-sm text-muted-foreground">Highest Bidder</div>
                <div className="text-3xl font-bold truncate">{highestBidder || 'No bids yet'}</div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full font-bold text-lg py-6" onClick={handlePlaceBid} disabled={timeLeft === 0}>
              Place Bid (₹{((room.currentBid || 0) + 5).toLocaleString()} Lakh)
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return <div>Auction has not started or has finished.</div>;
}