'use server';

/**
 * @fileOverview An AI agent that provides suggestions to improve movie reviews.
 *
 * - getReviewImprovementSuggestions - A function that generates improvement suggestions for a movie review.
 * - ReviewImprovementSuggestionsInput - The input type for the getReviewImprovementSuggestions function.
 * - ReviewImprovementSuggestionsOutput - The return type for the getReviewImprovementSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReviewImprovementSuggestionsInputSchema = z.object({
  reviewText: z
    .string()
    .describe('The text of the movie review that needs improvement suggestions.'),
});
export type ReviewImprovementSuggestionsInput = z.infer<
  typeof ReviewImprovementSuggestionsInputSchema
>;

const ReviewImprovementSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'AI-powered suggestions to improve the clarity, grammar, and overall impact of the review.'
    ),
});
export type ReviewImprovementSuggestionsOutput = z.infer<
  typeof ReviewImprovementSuggestionsOutputSchema
>;

export async function getReviewImprovementSuggestions(
  input: ReviewImprovementSuggestionsInput
): Promise<ReviewImprovementSuggestionsOutput> {
  return reviewImprovementSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reviewImprovementSuggestionsPrompt',
  input: {schema: ReviewImprovementSuggestionsInputSchema},
  output: {schema: ReviewImprovementSuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to provide suggestions for improving movie reviews.

  Please provide suggestions to improve the following movie review in terms of clarity, grammar, and overall impact, so that the user can express their opinions more effectively.

  Review Text: {{{reviewText}}}
  `,
});

const reviewImprovementSuggestionsFlow = ai.defineFlow(
  {
    name: 'reviewImprovementSuggestionsFlow',
    inputSchema: ReviewImprovementSuggestionsInputSchema,
    outputSchema: ReviewImprovementSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
