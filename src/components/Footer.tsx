import Link from "next/link";
import { Icons } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Icons.CricketBatBall className="h-6 w-6" />
          <p className="text-center text-sm leading-loose md:text-left text-muted-foreground">
            Built for IPL 2025. All rights reserved. &copy; {new Date().getFullYear()} IPL Auction.
          </p>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Made with ❤️ for cricket fans.
        </p>
      </div>
    </footer>
  );
}
