"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DeprecatedLeaderboardPage() {

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Leaderboard Removed</CardTitle>
        <CardDescription>This feature has been removed. Please use the Squads page to see player details.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>You can view all player squads and budgets on the 'Squads' tab.</p>
      </CardContent>
    </Card>
  );
}
