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
  // Chennai Super Kings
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

  // Delhi Capitals
  { id: '26', name: 'Abishek Porel', team: 'Delhi Capitals', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 23, description: 'Left-handed wicketkeeper batsman.' },
  { id: '27', name: 'Ben Duckett', team: 'Delhi Capitals', role: 'Wicket-Keeper', country: 'England', basePrice: 25, age: 31, description: 'Left-handed wicketkeeper batsman who can bowl offbreak.' },
  { id: '28', name: 'David Miller', team: 'Delhi Capitals', role: 'Batsman', country: 'South Africa', basePrice: 25, age: 36, description: 'Left-handed middle order batsman.' },
  { id: '29', name: 'Karun Nair', team: 'Delhi Capitals', role: 'Batsman', country: 'India', basePrice: 25, age: 33, description: 'Right-handed top order batsman.' },
  { id: '30', name: 'Pathum Nissanka', team: 'Delhi Capitals', role: 'Batsman', country: 'Sri Lanka', basePrice: 25, age: 27, description: 'Right-handed top order batsman.' },
  { id: '31', name: 'Sahil Parakh', team: 'Delhi Capitals', role: 'Batsman', country: 'India', basePrice: 25, age: 18, description: 'Young left-handed top order batsman.' },
  { id: '32', name: 'KL Rahul', team: 'Delhi Capitals', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 33, description: 'Right-handed wicketkeeper batsman.' },
  { id: '33', name: 'Nitish Rana', team: 'Delhi Capitals', role: 'Batsman', country: 'India', basePrice: 25, age: 31, description: 'Left-handed middle order batsman.' },
  { id: '34', name: 'Prithvi Shaw', team: 'Delhi Capitals', role: 'Batsman', country: 'India', basePrice: 25, age: 26, description: 'Right-handed opening batsman.' },
  { id: '35', name: 'Tristan Stubbs', team: 'Delhi Capitals', role: 'Wicket-Keeper', country: 'South Africa', basePrice: 25, age: 25, description: 'Right-handed wicketkeeper batsman.' },
  { id: '36', name: 'Axar Patel', team: 'Delhi Capitals', role: 'All-Rounder', country: 'India', basePrice: 25, age: 31, description: 'Captain and left-handed allrounder who bowls slow left-arm orthodox.' },
  { id: '37', name: 'Ajay Mandal', team: 'Delhi Capitals', role: 'All-Rounder', country: 'India', basePrice: 25, age: 29, description: 'Left-handed allrounder who bowls slow left-arm orthodox.' },
  { id: '38', name: 'Sameer Rizvi', team: 'Delhi Capitals', role: 'All-Rounder', country: 'India', basePrice: 25, age: 21, description: 'Right-handed allrounder who bowls offbreak.' },
  { id: '39', name: 'Ashutosh Sharma', team: 'Delhi Capitals', role: 'All-Rounder', country: 'India', basePrice: 25, age: 27, description: 'Right-handed batting allrounder.' },
  { id: '40', name: 'Madhav Tiwari', team: 'Delhi Capitals', role: 'All-Rounder', country: 'India', basePrice: 25, age: 22, description: 'Right-handed allrounder who bowls medium fast.' },
  { id: '41', name: 'Auqib Nabi', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 29, description: 'Right-arm medium bowler.' },
  { id: '42', name: 'Dushmantha Chameera', team: 'Delhi Capitals', role: 'Bowler', country: 'Sri Lanka', basePrice: 25, age: 33, description: 'Right-arm fast bowler.' },
  { id: '43', name: 'Kyle Jamieson', team: 'Delhi Capitals', role: 'Bowler', country: 'New Zealand', basePrice: 25, age: 30, description: 'Right-arm fast-medium bowler.' },
  { id: '44', name: 'Kuldeep Yadav', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 30, description: 'Left-arm wrist spin bowler.' },
  { id: '45', name: 'Mukesh Kumar', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 32, description: 'Right-arm medium bowler.' },
  { id: '46', name: 'T Natarajan', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 34, description: 'Left-arm medium bowler.' },
  { id: '47', name: 'Lungi Ngidi', team: 'Delhi Capitals', role: 'Bowler', country: 'South Africa', basePrice: 25, age: 29, description: 'Right-arm fast-medium bowler.' },
  { id: '48', name: 'Vipraj Nigam', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 21, description: 'Legbreak bowler.' },
  { id: '49', name: 'Mitchell Starc', team: 'Delhi Capitals', role: 'Bowler', country: 'Australia', basePrice: 25, age: 35, description: 'Left-arm fast bowler.' },
  { id: '50', name: 'Tripurana Vijay', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 24, description: 'Right-arm offbreak bowler.' },

  // Gujarat Titans
  { id: '51', name: 'Shubman Gill', team: 'Gujarat Titans', role: 'Batsman', country: 'India', basePrice: 25, age: 26, description: 'Captain and right-handed top order batsman.' },
  { id: '52', name: 'Anuj Rawat', team: 'Gujarat Titans', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 26, description: 'Left-handed wicketkeeper batsman.' },
  { id: '53', name: 'Tom Banton', team: 'Gujarat Titans', role: 'Wicket-Keeper', country: 'England', basePrice: 25, age: 27, description: 'Right-handed wicketkeeper batsman.' },
  { id: '54', name: 'Jos Buttler', team: 'Gujarat Titans', role: 'Wicket-Keeper', country: 'England', basePrice: 25, age: 35, description: 'Right-handed wicketkeeper batsman.' },
  { id: '55', name: 'Kumar Kushagra', team: 'Gujarat Titans', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 21, description: 'Right-handed wicketkeeper batsman.' },
  { id: '56', name: 'Sai Sudharsan', team: 'Gujarat Titans', role: 'Batsman', country: 'India', basePrice: 25, age: 24, description: 'Left-handed top order batsman.' },
  { id: '57', name: 'M Shahrukh Khan', team: 'Gujarat Titans', role: 'Batsman', country: 'India', basePrice: 25, age: 30, description: 'Right-handed batsman.' },
  { id: '58', name: 'Jason Holder', team: 'Gujarat Titans', role: 'All-Rounder', country: 'West Indies', basePrice: 25, age: 34, description: 'Bowling allrounder who bowls right-arm medium fast.' },
  { id: '59', name: 'Glenn Phillips', team: 'Gujarat Titans', role: 'All-Rounder', country: 'New Zealand', basePrice: 25, age: 28, description: 'Batting allrounder who bowls right-arm offbreak.' },
  { id: '60', name: 'Rashid Khan', team: 'Gujarat Titans', role: 'All-Rounder', country: 'Afghanistan', basePrice: 25, age: 27, description: 'Bowling allrounder who is a legbreak googly bowler.' },
  { id: '61', name: 'Nishant Sindhu', team: 'Gujarat Titans', role: 'All-Rounder', country: 'India', basePrice: 25, age: 21, description: 'Allrounder who bowls slow left-arm orthodox.' },
  { id: '62', name: 'Manav Suthar', team: 'Gujarat Titans', role: 'All-Rounder', country: 'India', basePrice: 25, age: 23, description: 'Bowling allrounder who bowls slow left-arm orthodox.' },
  { id: '63', name: 'Rahul Tewatia', team: 'Gujarat Titans', role: 'All-Rounder', country: 'India', basePrice: 25, age: 32, description: 'Bowling allrounder who is a legbreak bowler.' },
  { id: '64', name: 'Washington Sundar', team: 'Gujarat Titans', role: 'All-Rounder', country: 'India', basePrice: 25, age: 26, description: 'Bowling allrounder who bowls right-arm offbreak.' },
  { id: '65', name: 'Arshad Khan', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 27, description: 'Left-arm fast-medium bowler.' },
  { id: '66', name: 'Ashok Sharma', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 23, description: 'Right-arm medium bowler.' },
  { id: '67', name: 'Gurnoor Brar', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 25, description: 'Right-arm fast bowler.' },
  { id: '68', name: 'Mohammed Siraj', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 31, description: 'Right-arm fast bowler.' },
  { id: '69', name: 'Prasidh Krishna', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 29, description: 'Right-arm fast-medium bowler.' },
  { id: '70', name: 'Y Prithvi Raj', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: ![CDATA[export interface Player {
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
  // Chennai Super Kings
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

  // Delhi Capitals
  { id: '26', name: 'Abishek Porel', team: 'Delhi Capitals', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 23, description: 'Left-handed wicketkeeper batsman.' },
  { id: '27', name: 'Ben Duckett', team: 'Delhi Capitals', role: 'Wicket-Keeper', country: 'England', basePrice: 25, age: 31, description: 'Left-handed wicketkeeper batsman who can bowl offbreak.' },
  { id: '28', name: 'David Miller', team: 'Delhi Capitals', role: 'Batsman', country: 'South Africa', basePrice: 25, age: 36, description: 'Left-handed middle order batsman.' },
  { id: '29', name: 'Karun Nair', team: 'Delhi Capitals', role: 'Batsman', country: 'India', basePrice: 25, age: 33, description: 'Right-handed top order batsman.' },
  { id: '30', name: 'Pathum Nissanka', team: 'Delhi Capitals', role: 'Batsman', country: 'Sri Lanka', basePrice: 25, age: 27, description: 'Right-handed top order batsman.' },
  { id: '31', name: 'Sahil Parakh', team: 'Delhi Capitals', role: 'Batsman', country: 'India', basePrice: 25, age: 18, description: 'Young left-handed top order batsman.' },
  { id: '32', name: 'KL Rahul', team: 'Delhi Capitals', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 33, description: 'Right-handed wicketkeeper batsman.' },
  { id: '33', name: 'Nitish Rana', team: 'Delhi Capitals', role: 'Batsman', country: 'India', basePrice: 25, age: 31, description: 'Left-handed middle order batsman.' },
  { id: '34', name: 'Prithvi Shaw', team: 'Delhi Capitals', role: 'Batsman', country: 'India', basePrice: 25, age: 26, description: 'Right-handed opening batsman.' },
  { id: '35', name: 'Tristan Stubbs', team: 'Delhi Capitals', role: 'Wicket-Keeper', country: 'South Africa', basePrice: 25, age: 25, description: 'Right-handed wicketkeeper batsman.' },
  { id: '36', name: 'Axar Patel', team: 'Delhi Capitals', role: 'All-Rounder', country: 'India', basePrice: 25, age: 31, description: 'Captain and left-handed allrounder who bowls slow left-arm orthodox.' },
  { id: '37', name: 'Ajay Mandal', team: 'Delhi Capitals', role: 'All-Rounder', country: 'India', basePrice: 25, age: 29, description: 'Left-handed allrounder who bowls slow left-arm orthodox.' },
  { id: '38', name: 'Sameer Rizvi', team: 'Delhi Capitals', role: 'All-Rounder', country: 'India', basePrice: 25, age: 21, description: 'Right-handed allrounder who bowls offbreak.' },
  { id: '39', name: 'Ashutosh Sharma', team: 'Delhi Capitals', role: 'All-Rounder', country: 'India', basePrice: 25, age: 27, description: 'Right-handed batting allrounder.' },
  { id: '40', name: 'Madhav Tiwari', team: 'Delhi Capitals', role: 'All-Rounder', country: 'India', basePrice: 25, age: 22, description: 'Right-handed allrounder who bowls medium fast.' },
  { id: '41', name: 'Auqib Nabi', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 29, description: 'Right-arm medium bowler.' },
  { id: '42', name: 'Dushmantha Chameera', team: 'Delhi Capitals', role: 'Bowler', country: 'Sri Lanka', basePrice: 25, age: 33, description: 'Right-arm fast bowler.' },
  { id: '43', name: 'Kyle Jamieson', team: 'Delhi Capitals', role: 'Bowler', country: 'New Zealand', basePrice: 25, age: 30, description: 'Right-arm fast-medium bowler.' },
  { id: '44', name: 'Kuldeep Yadav', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 30, description: 'Left-arm wrist spin bowler.' },
  { id: '45', name: 'Mukesh Kumar', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 32, description: 'Right-arm medium bowler.' },
  { id: '46', name: 'T Natarajan', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 34, description: 'Left-arm medium bowler.' },
  { id: '47', name: 'Lungi Ngidi', team: 'Delhi Capitals', role: 'Bowler', country: 'South Africa', basePrice: 25, age: 29, description: 'Right-arm fast-medium bowler.' },
  { id: '48', name: 'Vipraj Nigam', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 21, description: 'Legbreak bowler.' },
  { id: '49', name: 'Mitchell Starc', team: 'Delhi Capitals', role: 'Bowler', country: 'Australia', basePrice: 25, age: 35, description: 'Left-arm fast bowler.' },
  { id: '50', name: 'Tripurana Vijay', team: 'Delhi Capitals', role: 'Bowler', country: 'India', basePrice: 25, age: 24, description: 'Right-arm offbreak bowler.' },
  
  // Gujarat Titans
  { id: '51', name: 'Shubman Gill', team: 'Gujarat Titans', role: 'Batsman', country: 'India', basePrice: 25, age: 26, description: 'Captain and right-handed opening batsman.' },
  { id: '52', name: 'Anuj Rawat', team: 'Gujarat Titans', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 26, description: 'Left-handed wicketkeeper batsman.' },
  { id: '53', name: 'Tom Banton', team: 'Gujarat Titans', role: 'Wicket-Keeper', country: 'England', basePrice: 25, age: 27, description: 'Right-handed wicketkeeper batsman.' },
  { id: '54', name: 'Jos Buttler', team: 'Gujarat Titans', role: 'Wicket-Keeper', country: 'England', basePrice: 25, age: 35, description: 'Right-handed wicketkeeper batsman.' },
  { id: '55', name: 'Kumar Kushagra', team: 'Gujarat Titans', role: 'Wicket-Keeper', country: 'India', basePrice: 25, age: 21, description: 'Right-handed wicketkeeper batsman.' },
  { id: '56', name: 'Sai Sudharsan', team: 'Gujarat Titans', role: 'Batsman', country: 'India', basePrice: 25, age: 24, description: 'Left-handed top order batsman.' },
  { id: '57', name: 'M Shahrukh Khan', team: 'Gujarat Titans', role: 'Batsman', country: 'India', basePrice: 25, age: 30, description: 'Right-handed batsman who can bowl offbreak.' },
  { id: '58', name: 'Jason Holder', team: 'Gujarat Titans', role: 'All-Rounder', country: 'West Indies', basePrice: 25, age: 34, description: 'Bowling allrounder who bowls right-arm medium-fast.' },
  { id: '59', name: 'Glenn Phillips', team: 'Gujarat Titans', role: 'All-Rounder', country: 'New Zealand', basePrice: 25, age: 28, description: 'Allrounder who bowls right-arm offbreak.' },
  { id: '60', name: 'Rashid Khan', team: 'Gujarat Titans', role: 'All-Rounder', country: 'Afghanistan', basePrice: 25, age: 27, description: 'Bowling allrounder who bowls legbreak googly.' },
  { id: '61', name: 'Nishant Sindhu', team: 'Gujarat Titans', role: 'All-Rounder', country: 'India', basePrice: 25, age: 21, description: 'Allrounder who bowls slow left-arm orthodox.' },
  { id: '62', name: 'Manav Suthar', team: 'Gujarat Titans', role: 'All-Rounder', country: 'India', basePrice: 25, age: 23, description: 'Bowling allrounder who bowls slow left-arm orthodox.' },
  { id: '63', name: 'Rahul Tewatia', team: 'Gujarat Titans', role: 'All-Rounder', country: 'India', basePrice: 25, age: 32, description: 'Bowling allrounder who bowls legbreak.' },
  { id: '64', name: 'Washington Sundar', team: 'Gujarat Titans', role: 'All-Rounder', country: 'India', basePrice: 25, age: 26, description: 'Bowling allrounder who bowls right-arm offbreak.' },
  { id: '65', name: 'Arshad Khan', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 27, description: 'Left-arm fast-medium bowler.' },
  { id: '66', name: 'Ashok Sharma', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 23, description: 'Right-arm medium bowler.' },
  { id: '67', name: 'Gurnoor Brar', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 25, description: 'Right-arm fast bowler.' },
  { id: '68', name: 'Mohammed Siraj', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 31, description: 'Right-arm fast bowler.' },
  { id: '69', name: 'Prasidh Krishna', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 29, description: 'Right-arm fast-medium bowler.' },
  { id: '70', name: 'Y Prithvi Raj', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 27, description: 'Left-arm medium bowler.' },
  { id: '71', name: 'Kagiso Rabada', team: 'Gujarat Titans', role: 'Bowler', country: 'South Africa', basePrice: 25, age: 30, description: 'Right-arm fast bowler.' },
  { id: '72', name: 'Sai Kishore', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 29, description: 'Slow left-arm orthodox bowler.' },
  { id: '73', name: 'Ishant Sharma', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 37, description: 'Right-arm fast-medium bowler.' },
  { id: '74', name: 'Luke Wood', team: 'Gujarat Titans', role: 'Bowler', country: 'England', basePrice: 25, age: 30, description: 'Left-arm fast-medium bowler.' },
  { id: '75', name: 'Jayant Yadav', team: 'Gujarat Titans', role: 'Bowler', country: 'India', basePrice: 25, age: 35, description: 'Right-arm offbreak bowler.' },
];
