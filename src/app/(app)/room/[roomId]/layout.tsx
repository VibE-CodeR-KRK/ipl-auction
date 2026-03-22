"use client";

import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { Gavel, Shield, BarChart2, Users, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const navItems = [
  { href: "", label: "Auction", icon: Gavel },
  { href: "/squad", label: "My Squad", icon: Shield },
  { href: "/leaderboard", label: "Leaderboard", icon: BarChart2 },
];

export default function RoomLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const params = useParams();
  const { toast } = useToast();
  const roomId = params.roomId as string;

  const handleShare = () => {
    const url = window.location.origin + `/room/${roomId}`;
    navigator.clipboard.writeText(roomId);
    toast({
      title: "Room Code Copied!",
      description: `Share the code "${roomId}" with your friends to join.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Auction Room</h1>
          <div className="flex items-center gap-2 text-foreground/70">
            <Users className="w-4 h-4" />
            <span>Room Code: <span className="font-mono font-bold text-primary tracking-widest">{roomId}</span></span>
          </div>
        </div>
        <Button onClick={handleShare} variant="outline">
          <Share2 className="mr-2 h-4 w-4" />
          Share Room Code
        </Button>
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        <aside className="lg:col-span-3 xl:col-span-2 mb-8 lg:mb-0">
          <nav className="flex lg:flex-col gap-2 p-2 rounded-lg border bg-card">
            {navItems.map((item) => {
              const href = `/room/${roomId}${item.href}`;
              const isActive = item.href === "" ? pathname === `/room/${roomId}` : pathname.startsWith(href);
              return (
                <Button
                  key={item.label}
                  asChild
                  variant={isActive ? "secondary" : "ghost"}
                  className="justify-start w-full"
                >
                  <Link href={href}>
                    <item.icon className="mr-2 h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                </Button>
              );
            })}
          </nav>
        </aside>
        <main className="lg:col-span-9 xl:col-span-10">
          {children}
        </main>
      </div>
    </div>
  );
}
