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

export const Icons = {
  Gavel,
  Users,
  Trophy,
  MoreHorizontal,
  Spinner,
  Command,
  CricketBatBall,
};
