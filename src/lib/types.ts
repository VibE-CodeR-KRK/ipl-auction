import { Timestamp } from 'firebase/firestore';

export type Player = {
  id: string;
  name: string;
  team: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicket-Keeper';
  basePrice: number; // in Lakhs
  age: number;
  description: string;
  imageId: string;
};

export type RoomUser = {
  uid: string;
  displayName: string;
  photoURL: string;
  isReady: boolean;
  budget: number;
};

export type Room = {
  id: string; // The document ID
  hostId: string;
  status: 'lobby' | 'auction' | 'finished';
  currentPlayerId?: string | null;
  currentBid?: number;
  currentBidderId?: string | null;
  timerEndsAt?: Timestamp | null;
  createdAt: Timestamp;
};
