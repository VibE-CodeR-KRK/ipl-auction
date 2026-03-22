import { Users, Trophy, MoreHorizontal, Command, LucideProps } from "lucide-react";
import type { SVGProps } from "react";

const Gavel = (props: SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    {...props}
  >
    <path d="m14 12-8.5 8.5a2.12 2.12 0 1 1-3-3L11 9"/>
    <path d="M15 13 9 7l4-4 6 6h3l-4 4Z"/>
    <path d="m22 2-3 3"/>
    <path d="m13 17.5 9 13.5"/>
  </svg>
);


const CricketBatBall = (props: SVGProps<SVGSVGElement>) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        {...props}
    >
        <path d="m14.5 3.5-3 3L6 12v6h6l5.5-5.5-3-3Z"/>
        <path d="M12 12 6 6"/>
        <circle cx="18" cy="18" r="2"/>
    </svg>
);

const Spinner = ({ className, ...props }: LucideProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`animate-spin ${className}`}
    {...props}
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

const Google = (props: SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
        <title>Google</title>
        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.08-2.58 1.9-4.59 1.9-3.41 0-6.18-2.8-6.18-6.18s2.77-6.18 6.18-6.18c1.93 0 3.25.78 4.19 1.69l2.6-2.6C16.83 2.09 14.86 1 12.48 1 7.03 1 3 5.03 3 10.5s4.03 9.5 9.48 9.5c2.73 0 4.88-.91 6.48-2.62 1.66-1.74 2.18-4.14 2.18-7.17 0-.61-.06-1.21-.17-1.79h-8.8z"/>
    </svg>
);

export const Icons = {
  Gavel,
  Users,
  Trophy,
  MoreHorizontal,
  Spinner,
  Command,
  CricketBatBall,
  Google,
};
