'use server';
/**
 * @fileOverview This file defines a Genkit flow to generate a concise AI summary for an IPL player.
 *
 * - aiPlayerSummary - A function that generates an AI summary for a given IPL player.
 * - AIPlayerSummaryInput - The input type for the aiPlayerSummary function.
 * - AIPlayerSummaryOutput - The return type for the aiPlayerSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIPlayerSummaryInputSchema = z.object({
  name: z.string().describe('The name of the IPL player.'),
  team: z.string().describe('The current IPL team of the player.'),
  role: z
    .enum(['batsman', 'bowler', 'all-rounder', 'wicket-keeper'])
    .describe('The playing role of the player (batsman, bowler, all-rounder, wicket-keeper).'),
  basePrice: z.number().describe('The base price of the player in Lakhs (e.g., 50 for 50 Lakh).'),
  stats: z.string().optional().describe('Optional: A brief overview of the player\'s key statistics or achievements.'),
});
export type AIPlayerSummaryInput = z.infer<typeof AIPlayerSummaryInputSchema>;

const AIPlayerSummaryOutputSchema = z.string().describe('A concise AI-generated summary of the player\'s key strengths, role, and potential impact.');
export type AIPlayerSummaryOutput = z.infer<typeof AIPlayerSummaryOutputSchema>;

export async function aiPlayerSummary(input: AIPlayerSummaryInput): Promise<AIPlayerSummaryOutput> {
  return aiPlayerSummaryFlow(input);
}

const aiPlayerSummaryPrompt = ai.definePrompt({
  name: 'aiPlayerSummaryPrompt',
  input: { schema: AIPlayerSummaryInputSchema },
  output: { schema: AIPlayerSummaryOutputSchema },
  prompt: `You are an expert cricket commentator providing a concise, insightful summary of an IPL player for an auction. Your goal is to highlight their key strengths, role, and potential impact to help team owners decide whether to bid.

Player Name: {{{name}}}
Team: {{{team}}}
Role: {{{role}}}
Base Price: ₹{{{basePrice}}} Lakh
{{#if stats}}
Key Stats/Achievements: {{{stats}}}
{{/if}}

Provide a summary of approximately 2-3 sentences. Focus on their core abilities and how they can contribute to an IPL team.`,
});

const aiPlayerSummaryFlow = ai.defineFlow(
  {
    name: 'aiPlayerSummaryFlow',
    inputSchema: AIPlayerSummaryInputSchema,
    outputSchema: AIPlayerSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await aiPlayerSummaryPrompt(input);
    return output!;
  }
);
