export interface Player {
  id: string;
  name: string;
  team: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicket-Keeper';
  country: string;
  basePrice: number;
  age: number;
  description: string;
}

export const players: Player[] = [
  { id: '1', name: 'Ruturaj Gaikwad', team: 'Chennai Super Kings', role: 'Batsman', country: 'India', basePrice: 25, age: 28, description: 'Captain and right-handed opening batsman.' },
  { id: '2', name: 'Dewald Brevis', team: 'Chennai Super Kings', role: 'Batsman', country: 'South Africa', basePrice: 25, age: 22, description: 'Right-handed middle order batter, known as \'Baby AB\'.' },
  { id: '3', name: 'MS Dhoni', team: 'Chennai Super Kings', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 44, description: 'Legendary right-handed wicketkeeper batsman.' },
  { id: '4', name: 'Kartik Sharma', team: 'Chennai Super Kings', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 19, description: 'Young right-handed wicketkeeper batsman.' },
  { id: '5', name: 'Sarfaraz Khan', team: 'Chennai Super Kings', role: 'Batsman', country: 'India', basePrice: 25, age: 28, description: 'Right-handed middle order batsman and legbreak bowler.' },
  { id: '6', name: 'Ayush Mhatre', team: 'Chennai Super Kings', role: 'Batsman', country: 'India', basePrice: 25, age: 18, description: 'Right-handed top order batsman.' },
  { id: '7', name: 'Urvil Patel', team: 'Chennai Super Kings', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 27, description: 'Right-handed wicketkeeper batsman.' },
  { id: '8', name: 'Sanju Samson', team: 'Chennai Super Kings', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 31, description: 'Experienced right-handed wicketkeeper batsman.' },
  { id: '9', name: 'Aman Khan', team: 'Chennai Super Kings', role: 'All-Rounder', country: 'India', basePrice: 25, age: 28, description: 'Right-handed allrounder who bowls right-arm medium.' },
  { id: '10', name: 'Shivam Dube', team: 'Chennai Super Kings', role: 'All-Rounder', country: 'India', basePrice: 25, age: 32, description: 'Left-handed batting allrounder who bowls right-arm medium.' },
  { id: '11', name: 'Zak Foulkes', team: 'Chennai Super Kings', role: 'All-Rounder', country: 'Australia', basePrice: 25, age: 23, description: 'Right-handed allrounder who bowls right-arm medium.' },
  { id: '12', name: 'Ramakrishna Ghosh', team: 'Chennai Super Kings', role: 'All-Rounder', country: 'India', basePrice: 25, age: 28, description: 'Bowling allrounder who bowls right-arm medium fast.' },
  { id: '13', name: 'Anshul Kamboj', team: 'Chennai Super Kings', role: 'All-Rounder', country: 'India', basePrice: 25, age: 24, description: 'Bowling allrounder who bowls right-arm medium.' },
  { id: '14', name: 'Jamie Overton', team: 'Chennai Super Kings', role: 'All-Rounder', country: 'England', basePrice: 25, age: 31, description: 'Bowling allrounder who bowls right-arm fast.' },
  { id: '15', name: 'Matthew Short', team: 'Chennai Super Kings', role: 'All-Rounder', country: 'Australia', basePrice: 25, age: 30, description: 'Batting allrounder who bowls right-arm offbreak.' },
  { id: '16', name: 'Prashant Veer', team: 'Chennai Super Kings', role: 'All-Rounder', country: 'India', basePrice: 25, age: 19, description: 'Bowling allrounder who bowls slow left-arm orthodox.' },
  { id: '17', name: 'Khaleel Ahmed', team: 'Chennai Super Kings', role: 'Bowler', country: 'India', basePrice: 25, age: 27, description: 'Left-arm fast-medium bowler.' },
  { id: '18', name: 'Rahul Chahar', team: 'Chennai Super Kings', role: 'Bowler', country: 'India', basePrice: 25, age: 26, description: 'Legbreak googly bowler.' },
  { id: '19', name: 'Shreyas Gopal', team: 'Chennai Super Kings', role: 'Bowler', country: 'India', basePrice: 25, age: 32, description: 'Right-arm legbreak bowler.' },
  { id: '20', name: 'Gurjapneet Singh', team: 'Chennai Super Kings', role: 'Bowler', country: 'India', basePrice: 25, age: 27, description: 'Left-arm medium-fast bowler.' },
  { id: '21', name: 'Matt Henry', team: 'Chennai Super Kings', role: 'Bowler', country: 'New Zealand', basePrice: 25, age: 33, description: 'Right-arm fast-medium bowler.' },
  { id: '22', name: 'Akeal Hosein', team: 'Chennai Super Kings', role: 'Bowler', country: 'West Indies', basePrice: 25, age: 32, description: 'Slow left-arm orthodox bowler.' },
  { id: '23', name: 'Mukesh Choudhary', team: 'Chennai Super Kings', role: 'Bowler', country: 'India', basePrice: 25, age: 29, description: 'Left-arm medium bowler.' },
  { id: '24', name: 'Noor Ahmad', team: 'Chennai Super Kings', role: 'Bowler', country: 'Afghanistan', basePrice: 25, age: 20, description: 'Left-arm wrist spin bowler.' },
  { id: '25', name: 'Nathan Ellis', team: 'Chennai Super Kings', role: 'Bowler', country: 'Australia', basePrice: 25, age: 31, description: 'Right-arm fast-medium bowler.' },
];
