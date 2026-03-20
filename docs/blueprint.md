# **App Name**: IPL Auction

## Core Features:

- Landing Page Display: Showcases the app's core concept with a bold hero section, a clear subheading, a 'Enter the Auction' CTA, and a 'How it works' section detailing the 3-step process.
- User Authentication & Profile: Secure user login and registration using Google Sign-In via Firebase Authentication, including creation of a user profile with display name and avatar.
- Room Management System: Allows users to create new auction rooms (generating a unique code) or join existing ones. Features a lobby displaying joined players' ready status and host controls to start the auction for up to 10 players. Data managed via Firestore.
- Player Database Management: Stores and retrieves details for 247 real IPL players, including name, current team, playing role (batsman, bowler, all-rounder, wicket-keeper), and base price. Data fetched from Firestore.
- Real-time Auction Engine: Facilitates live bidding on players one at a time (randomized or sequential). Includes a 15-second bid countdown timer, minimum bid increments (₹5 Lakh), highest bidder determination, budget deduction from a ₹100 Crore wallet, and real-time synchronization using Firebase Realtime Database.
- Squad Management & Rules Enforcement: Allows users to view their purchased players, remaining budget, and a breakdown of their squad composition. Enforces team composition rules (e.g., min 1 WK, 3 batsmen, 2 all-rounders, 3 bowlers) and player count rules (min 15, max 25). Data stored in Firestore.
- Live Leaderboard: Displays a real-time leaderboard ranking all room participants based on their total squad fantasy points (mocked/static for initial implementation). Data synchronized with Firestore.

## Style Guidelines:

- Dark background: Use a deep dark shade like '#0a0a0a' or a rich deep navy to establish a cricket-themed atmosphere.
- Vibrant Accents: Incorporate IPL-style vibrant colors such as gold, orange, or specific team colors for highlights, interactive elements, and key information.
- Headline Font: Bold and modern sans-serif typeface for headlines and prominent text, ensuring high impact.
- Body Font: Clean and readable sans-serif typeface for body text, optimizing for legibility across various screen sizes.
- Modern and thematic icons: Utilize icons that are clean, simple, and align with the cricket/auction theme for navigation and actions.
- Card-based UI: Implement a clean, modular card-based design for displaying players, bids, and other information.
- Mobile Responsiveness: Ensure the application's layout adapts seamlessly to different screen sizes, providing an optimal experience on mobile devices.
- Smooth Scroll: Implement smooth scrolling effects for enhanced user experience and visual flow across sections.
- Bid Placement Animations: Incorporate subtle, smooth animations and micro-interactions when bids are placed, confirmed, or updated to provide real-time feedback.