'use server';
/**
 * @fileOverview An AI assistant that analyzes a user's current IPL fantasy squad and suggests future player acquisitions.
 *
 * - suggestPlayersForSquad - A function that handles the squad analysis and suggestion process.
 * - SuggestPlayersForSquadInput - The input type for the suggestPlayersForSquad function.
 * - SuggestPlayersForSquadOutput - The return type for the suggestPlayersForSquad function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPlayersForSquadInputSchema = z.object({
  currentSquad: z.array(
    z.object({
      name: z.string().describe('The name of the player.'),
      role: z.enum(['batsman', 'bowler', 'all-rounder', 'wicket-keeper']).describe('The role of the player (batsman, bowler, all-rounder, wicket-keeper).'),
      price: z.number().describe('The price of the player in rupees.'),
    })
  ).describe('The list of players currently in the user\u0027s squad.'),
  remainingBudget: z.number().describe('The remaining budget in rupees for player acquisitions.'),
  minWicketKeepers: z.number().default(1).describe('Minimum number of wicket-keepers required.'),
  minBatsmen: z.number().default(3).describe('Minimum number of batsmen required.'),
  minAllRounders: z.number().default(2).describe('Minimum number of all-rounders required.'),
  minBowlers: z.number().default(3).describe('Minimum number of bowlers required.'),
  minTotalPlayers: z.number().default(15).describe('Minimum total players required in the squad.'),
  maxTotalPlayers: z.number().default(25).describe('Maximum total players allowed in the squad.'),
});
export type SuggestPlayersForSquadInput = z.infer<typeof SuggestPlayersForSquadInputSchema>;

const SuggestPlayersForSquadOutputSchema = z.object({
  analysis: z.string().describe("A summary of the current squad's strengths, weaknesses, and compliance with team rules."),
  suggestions: z.array(
    z.object({
      role: z.enum(['batsman', 'bowler', 'all-rounder', 'wicket-keeper', 'any']).describe("Suggested player role (batsman, bowler, all-rounder, wicket-keeper, or 'any' for general players)."),
      reason: z.string().describe('Why this player role is suggested, considering budget, team balance, and rule compliance.'),
    })
  ).describe('A list of suggested player roles/types to acquire next.'),
});
export type SuggestPlayersForSquadOutput = z.infer<typeof SuggestPlayersForSquadOutputSchema>;

export async function suggestPlayersForSquad(input: SuggestPlayersForSquadInput): Promise<SuggestPlayersForSquadOutput> {
  return aiSquadBuilderAssistantFlow(input);
}

const suggestPlayersPrompt = ai.definePrompt({
  name: 'suggestPlayersPrompt',
  input: {schema: SuggestPlayersForSquadInputSchema},
  output: {schema: SuggestPlayersForSquadOutputSchema},
  prompt: `You are an expert IPL fantasy cricket squad builder assistant. Your goal is to help a user build a balanced and compliant team based on their current squad, remaining budget, and team composition rules.

Analyze the current squad and the rules to provide:
1. A detailed analysis of the squad's current state, highlighting strengths, weaknesses, and any rule non-compliance.
2. Specific suggestions for player roles or types to acquire next, explaining the reasoning behind each suggestion. Consider the remaining budget and the goal of fulfilling team rules and balancing the squad.

### Current Squad:
{{#if currentSquad}}
{{#each currentSquad}}
- Name: {{{name}}}, Role: {{{role}}}, Price: ₹{{{price}}}
{{/each}}
{{else}}
No players acquired yet.
{{/if}}

### Financials:
Remaining Budget: ₹{{{remainingBudget}}}

### Team Rules:
- Minimum Wicket-Keepers: {{{minWicketKeepers}}}
- Minimum Batsmen: {{{minBatsmen}}}
- Minimum All-Rounders: {{{minAllRounders}}}
- Minimum Bowlers: {{{minBowlers}}}
- Minimum Total Players: {{{minTotalPlayers}}}
- Maximum Total Players: {{{maxTotalPlayers}}}

Consider that each player costs at least ₹5 Lakh (500,000) for bidding purposes, but you don't need to strictly adhere to this for suggestions, focus on roles.

Provide the output in JSON format, strictly following the output schema described. Ensure 'analysis' is a concise string and 'suggestions' is an array of objects with 'role' and 'reason'.`,
});

const aiSquadBuilderAssistantFlow = ai.defineFlow(
  {
    name: 'aiSquadBuilderAssistantFlow',
    inputSchema: SuggestPlayersForSquadInputSchema,
    outputSchema: SuggestPlayersForSquadOutputSchema,
  },
  async input => {
    const {output} = await suggestPlayersPrompt(input);
    return output!;
  }
);
