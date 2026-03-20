"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "@/components/Icons";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
      toast({
        title: "Success!",
        description: "You've successfully signed in.",
      });
      router.push("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your login attempt.",
      });
    }
  };

  if (loading || user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Icons.Spinner className="h-12 w-12" />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Icons.CricketBatBall className="w-16 h-16 mx-auto text-primary" />
          <CardTitle className="text-3xl font-headline mt-4">IPL Auction</CardTitle>
          <CardDescription>Sign in to create or join an auction room.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full font-bold" onClick={handleLogin} disabled={loading}>
            {loading ? (
              <Icons.Spinner className="mr-2 h-4 w-4" />
            ) : (
              <Icons.Google className="mr-2 h-4 w-4" />
            )}
            Sign In with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
