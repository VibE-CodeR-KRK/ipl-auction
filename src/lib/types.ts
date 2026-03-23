export type Player = {
  id: string;
  name: string;
  team: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicket-Keeper';
  country: string;
  basePrice: number; // in Lakhs
  age: number;
  description: string;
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
  status: 'waiting' | 'auctioning' | 'finished';
  currentPlayerId: string | null;
  currentBid: Bid;
  timerEnd: number | null;
  auctionQueue: string[];
  soldPlayers: { [key: string]: SquadPlayer };
  auctionTimerDuration: number;
  skippedBy: string[];
  endAuctionVotes: string[];
};
