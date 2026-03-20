import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "@/components/Icons";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const howItWorks = [
  {
    title: "Auction",
    description: "Bid on 247 real IPL players in a live auction room.",
    icon: <Icons.Gavel className="w-10 h-10" />,
  },
  {
    title: "Build",
    description: "Assemble a squad of 15 within a ₹100 Crore budget.",
    icon: <Icons.Users className="w-10 h-10" />,
  },
  {
    title: "Compete",
    description: "Track squad performance on a live leaderboard all season.",
    icon: <Icons.Trophy className="w-10 h-10" />,
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-cricket");
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="relative w-full h-[70vh] md:h-[80vh] flex items-center justify-center text-center">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
          <div className="relative z-10 container px-4 md:px-6">
            <div className="max-w-4xl mx-auto space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-black tracking-tighter text-primary">
                Run your own IPL auction with friends.
              </h1>
              <p className="max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
                Create a room. Invite your friends. Bid on real IPL players.
                Compete all season.
              </p>
              <Button asChild size="lg" className="font-bold text-lg">
                <Link href="/dashboard">Enter the Auction</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
                  How It Works
                </h2>
                <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  A simple three-step process to start your own fantasy league.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-sm items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12">
              {howItWorks.map((item, index) => (
                <Card key={index} className="bg-card/80 backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-full">
                      {item.icon}
                    </div>
                    <div className="flex flex-col">
                       <div className="text-sm text-primary font-bold">Step {index + 1}</div>
                       <CardTitle className="font-headline">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
