'use server';

/**
 * @fileOverview An AI-powered search answering agent.
 *
 * - aiSearchAnswering - A function that answers user questions based on web searches.
 * - AiSearchAnsweringInput - The input type for the aiSearchAnswering function.
 * - AiSearchAnsweringOutput - The return type for the aiSearchAnswering function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSearchAnsweringInputSchema = z.object({
  query: z.string().describe('The user query to answer using web search.'),
});
export type AiSearchAnsweringInput = z.infer<typeof AiSearchAnsweringInputSchema>;

const AiSearchAnsweringOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type AiSearchAnsweringOutput = z.infer<typeof AiSearchAnsweringOutputSchema>;

export async function aiSearchAnswering(input: AiSearchAnsweringInput): Promise<AiSearchAnsweringOutput> {
  return aiSearchAnsweringFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSearchAnsweringPrompt',
  input: {schema: AiSearchAnsweringInputSchema},
  output: {schema: AiSearchAnsweringOutputSchema},
  prompt: `You are an AI assistant that answers questions based on web search results.

  Answer the following question using the provided search results. Be concise and informative.

  Question: {{{query}}}

  Search Results: {{ search query=query }}
  `,
});

const aiSearchAnsweringFlow = ai.defineFlow(
  {
    name: 'aiSearchAnsweringFlow',
    inputSchema: AiSearchAnsweringInputSchema,
    outputSchema: AiSearchAnsweringOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
