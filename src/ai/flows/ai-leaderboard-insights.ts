'use server';
/**
 * @fileOverview An AI agent that provides commentary and insights on the IPL Fantasy Auction leaderboard.
 *
 * - getLeaderboardInsights - A function that generates a summary of the current leaderboard.
 * - LeaderboardInsightsInput - The input type for the getLeaderboardInsights function.
 * - LeaderboardInsightsOutput - The return type for the getLeaderboardInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LeaderboardEntrySchema = z.object({
  playerName: z.string().describe('The display name of the player.'),
  squadScore: z.number().describe('The total fantasy points of the player\'s squad.').default(0),
  squadCompositionSummary: z
    .string()
    .describe("A brief summary of the player's squad composition, e.g., 'heavy on batsmen' or 'balanced'.")
    .optional(),
});

const LeaderboardInsightsInputSchema = z.object({
  leaderboardData: z.array(LeaderboardEntrySchema).describe('An array of objects representing the current leaderboard, sorted by squadScore in descending order.'),
});
export type LeaderboardInsightsInput = z.infer<typeof LeaderboardInsightsInputSchema>;

const LeaderboardInsightsOutputSchema = z.object({
  commentary: z.string().describe('A brief, engaging commentary or highlight reel summary of the leaderboard.'),
});
export type LeaderboardInsightsOutput = z.infer<typeof LeaderboardInsightsOutputSchema>;

export async function getLeaderboardInsights(
  input: LeaderboardInsightsInput
): Promise<LeaderboardInsightsOutput> {
  return aiLeaderboardInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'leaderboardInsightsPrompt',
  input: {schema: LeaderboardInsightsInputSchema},
  output: {schema: LeaderboardInsightsOutputSchema},
  prompt: `You are an enthusiastic sports commentator for an IPL Fantasy Auction. Your goal is to provide a brief, engaging commentary or highlight reel summary of the current leaderboard. Focus on: 
- Top performers (the leaders)
- Close contests (players with similar scores)
- Any notable squad compositions if available.

Here is the current leaderboard data, sorted by score:

{{#each leaderboardData}}
- {{playerName}} (Score: {{squadScore}}){{#if squadCompositionSummary}} - Squad: {{squadCompositionSummary}}{{/if}}
{{/each}}

Provide a summary in an excited, commentary style. The commentary should be concise and around 2-3 paragraphs.`, 
});

const aiLeaderboardInsightsFlow = ai.defineFlow(
  {
    name: 'aiLeaderboardInsightsFlow',
    inputSchema: LeaderboardInsightsInputSchema,
    outputSchema: LeaderboardInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
