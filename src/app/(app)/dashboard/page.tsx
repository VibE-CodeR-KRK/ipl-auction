"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { PartyPopper, LogIn } from "lucide-react";
import { firestore } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { doc, setDoc, getDoc, writeBatch } from "firebase/firestore";
import { generateRoomCode } from "@/lib/utils";
import type { Room, RoomPlayer } from "@/lib/types";

export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [roomCode, setRoomCode] = useState("");
  const [timerDuration, setTimerDuration] = useState(15);
  const { user } = useAuth();

  const handleCreateRoom = async () => {
    if (!user) {
      toast({ variant: "destructive", title: "You must be logged in to create a room." });
      return;
    }
    const newRoomCode = generateRoomCode();
    const roomRef = doc(firestore, "rooms", newRoomCode);
    const playerRef = doc(firestore, "rooms", newRoomCode, "players", user.uid);

    const newRoom: Omit<Room, "players"> = {
      code: newRoomCode,
      hostId: user.uid,
      status: 'waiting',
      currentPlayerId: null,
      currentBid: { amount: 0, bidderId: null, bidderName: null },
      timerEnd: null,
      auctionQueue: [],
      soldPlayers: {},
      auctionTimerDuration: timerDuration,
      remainingTimeOnPause: null,
    };

    const newPlayer: RoomPlayer = {
        uid: user.uid,
        name: user.displayName || 'Host',
        photoURL: user.photoURL || '',
        budget: 10000,
        squad: [],
        isReady: false,
    };

    try {
      const batch = writeBatch(firestore);
      batch.set(roomRef, newRoom);
      batch.set(playerRef, newPlayer);
      await batch.commit();

      toast({
        title: "Room Created!",
        description: `Your new room code is ${newRoomCode}. Redirecting...`,
      });
      router.push(`/room/${newRoomCode}`);
    } catch (error) {
      console.error("Error creating room: ", error);
      toast({ variant: "destructive", title: "Failed to create room." });
    }
  };

  const handleJoinRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({ variant: "destructive", title: "You must be logged in to join a room." });
      return;
    }
    const code = roomCode.trim().toUpperCase();
    if (code.length !== 6) {
      toast({ variant: "destructive", title: "Invalid Code", description: "Room codes must be 6 characters long." });
      return;
    }

    const roomRef = doc(firestore, `rooms/${code}`);
    try {
      const roomSnap = await getDoc(roomRef);
      if (roomSnap.exists()) {
        const roomData = roomSnap.data() as Room;
        if (roomData.status !== 'waiting') {
          toast({ variant: "destructive", title: "Auction in Progress", description: "This auction has already started or is finished." });
          return;
        }

        const playerRef = doc(firestore, `rooms/${code}/players/${user.uid}`);
        await setDoc(playerRef, {
          uid: user.uid,
          name: user.displayName || `Player ${Math.floor(Math.random() * 1000)}`,
          photoURL: user.photoURL || "",
          budget: 10000,
          squad: [],
          isReady: false,
        }, { merge: true });

        router.push(`/room/${code}`);
      } else {
        toast({ variant: "destructive", title: "Room Not Found", description: "The room code you entered does not exist." });
      }
    } catch (error) {
      console.error("Error joining room: ", error);
      toast({ variant: "destructive", title: "Failed to join room.", description: "There was a network issue." });
    }
  };

  return (
    <div className="container py-12 md:py-24">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Welcome to the Auction</h1>
        <p className="text-lg text-foreground/80 mt-2">Create a new auction room or join an existing one to get started.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-2xl">
              <PartyPopper className="text-primary" />
              Create a New Room
            </CardTitle>
            <CardDescription>
              Start a new auction and invite your friends to join.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow space-y-6 pt-6">
            <div className="space-y-4">
              <Label htmlFor="timer-duration" className="text-center block">Bid Timer Duration ({timerDuration}s)</Label>
              <div className="flex items-center gap-4 px-4">
                <span className="text-sm text-muted-foreground">10s</span>
                <Slider
                  id="timer-duration"
                  min={10}
                  max={25}
                  step={1}
                  value={[timerDuration]}
                  onValueChange={(value) => setTimerDuration(value[0])}
                />
                <span className="text-sm text-muted-foreground">25s</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full font-bold" onClick={handleCreateRoom}>
              Create Room
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="flex flex-col">
          <form onSubmit={handleJoinRoom}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                <LogIn className="text-primary" />
                Join an Existing Room
              </CardTitle>
              <CardDescription>
                Enter the 6-character room code you received.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="space-y-2">
                <Label htmlFor="room-code">Room Code</Label>
                <Input
                  id="room-code"
                  placeholder="e.g., AX92KL"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value)}
                  required
                  maxLength={6}
                  className="uppercase"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full font-bold">
                Join Room
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
