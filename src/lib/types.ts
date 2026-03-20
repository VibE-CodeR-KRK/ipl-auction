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
};

export type Room = {
  id: string;
  hostId: string;
  status: 'lobby' | 'auction' | 'finished';
  users: RoomUser[];
  // other room properties
};
