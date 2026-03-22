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

export type SquadPlayer = {
  id: string;
  name: string;
  soldPrice: number;
};

export type RoomPlayer = {
  uid: string;
  name: string;
  budget: number;
  squad: SquadPlayer[];
  isReady: boolean;
  photoURL?: string;
};

export type Bid = {
  amount: number;
  bidderId: string | null;
  bidderName: string | null;
};

export type Room = {
  code: string;
  hostId: string;
  status: 'waiting' | 'auctioning' | 'paused' | 'finished';
  currentPlayerId: string | null;
  currentBid: Bid;
  timerEnd: number | null;
  auctionQueue: string[];
  soldPlayers: { [key: string]: SquadPlayer };
  auctionTimerDuration: number;
  remainingTimeOnPause?: number | null;
};
