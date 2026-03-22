"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { PartyPopper, LogIn } from "lucide-react";
import { doc, setDoc, serverTimestamp, collection, addDoc } from "firebase/firestore";
import { firestore } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";


export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [roomCode, setRoomCode] = useState("");
  const { user } = useAuth();

  const handleCreateRoom = async () => {
    if (!user) {
        toast({ variant: "destructive", title: "You must be logged in to create a room." });
        return;
    }
    try {
        const roomRef = await addDoc(collection(firestore, "rooms"), {
            hostId: user.uid,
            status: "lobby",
            createdAt: serverTimestamp(),
            currentPlayerId: null,
            currentBid: 0,
            currentBidderId: null,
            timerEndsAt: null,
        });

        // Add host as the first user in the room
        await setDoc(doc(firestore, "rooms", roomRef.id, "users", user.uid), {
            displayName: user.displayName || "Host",
            photoURL: user.photoURL || "",
            isReady: false,
            budget: 10000, // 100 Crore
        });
        
        toast({
            title: "Room Created!",
            description: `Your new room code is ${roomRef.id}. Redirecting...`,
        });
        router.push(`/room/${roomRef.id}`);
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
    if (roomCode.trim().length >= 6) {
      // Add user to the room's subcollection
      try {
        await setDoc(doc(firestore, "rooms", roomCode, "users", user.uid), {
          displayName: user.displayName || `Player ${Math.floor(Math.random()*1000)}`,
          photoURL: user.photoURL || "",
          isReady: false,
          budget: 10000,
        }, { merge: true }); // Merge to not overwrite existing room data if they are rejoining

        toast({
          title: "Joining Room...",
          description: `Attempting to join room ${roomCode}.`,
        });
        router.push(`/room/${roomCode}`);
      } catch (error) {
        console.error("Error joining room: ", error);
        toast({ variant: "destructive", title: "Failed to join room.", description: "The room may not exist or there was a network issue." });
      }
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Code",
        description: "Room codes must be valid.",
      });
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
          <CardContent className="flex-grow flex items-center justify-center">
            <p className="text-foreground/70">Click the button below to generate a unique room code.</p>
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
                Enter the room code you received from a friend.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="space-y-2">
                <Label htmlFor="room-code">Room Code</Label>
                <Input
                  id="room-code"
                  placeholder="e.g., AB12CD"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value)}
                  required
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