import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateRoomCode(length: number = 6): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function toCrore(lakhs: number): string {
    if (typeof lakhs !== 'number') return '₹0 Cr';
    const crore = lakhs / 100;
    return `₹${crore.toFixed(2)} Cr`;
}

export const teamColors: { [key: string]: string } = {
  "Mumbai Indians": "text-blue-500",
  "Royal Challengers Bengaluru": "text-red-600",
  "Chennai Super Kings": "text-yellow-400",
  "Lucknow Super Giants": "text-cyan-400",
  "Gujarat Titans": "text-indigo-900",
  "Punjab Kings": "text-red-500",
  "Delhi Capitals": "text-blue-700",
  "Rajasthan Royals": "text-pink-500",
  "Kolkata Knight Riders": "text-purple-700",
  "Sunrisers Hyderabad": "text-orange-500",
};

export function getCountryFlag(country: string): string {
    const countryCodeMapping: { [key: string]: string } = {
        'India': '🇮🇳',
        'New Zealand': '🇳🇿',
        'England': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
        'South Africa': '🇿🇦',
        'Sri Lanka': '🇱🇰',
        'USA': '🇺🇸',
        'Australia': '🇦🇺',
        'Singapore': '🇸🇬',
        'West Indies': '🇼🇮',
        'Afghanistan': '🇦🇫',
        'Bangladesh': '🇧🇩',
    };
    return countryCodeMapping[country] || country;
}
