'use server';

/**
 * @fileOverview A personalized greeting AI agent.
 *
 * - personalizedGreeting - A function that handles the personalized greeting process.
 * - PersonalizedGreetingInput - The input type for the personalizedGreeting function.
 * - PersonalizedGreetingOutput - The return type for the personalizedGreeting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedGreetingInputSchema = z.object({
  location: z
    .string()
    .describe('The location of the visitor.'),
  browsingHistory: z.string().describe('The browsing history of the visitor.'),
});
export type PersonalizedGreetingInput = z.infer<typeof PersonalizedGreetingInputSchema>;

const PersonalizedGreetingOutputSchema = z.object({
  greeting: z.string().describe('The personalized greeting message.'),
});
export type PersonalizedGreetingOutput = z.infer<typeof PersonalizedGreetingOutputSchema>;

export async function personalizedGreeting(input: PersonalizedGreetingInput): Promise<PersonalizedGreetingOutput> {
  try {
    return await personalizedGreetingFlow(input);
  } catch (error) {
    console.error("AI Greeting Error: Failed to generate greeting. Check if GEMINI_API_KEY is set correctly in your environment.", error);
    // Return a default greeting on error
    return { greeting: "Welcome, traveler of the digital cosmos!" };
  }
}

const prompt = ai.definePrompt({
  name: 'personalizedGreetingPrompt',
  input: {schema: PersonalizedGreetingInputSchema},
  output: {schema: PersonalizedGreetingOutputSchema},
  prompt: `You are an AI assistant that generates personalized greeting messages for website visitors.

  Based on the visitor's location and browsing history, create a welcoming and engaging greeting message.

  Location: {{{location}}}
  Browsing History: {{{browsingHistory}}}

  Greeting:`,
});

const personalizedGreetingFlow = ai.defineFlow(
  {
    name: 'personalizedGreetingFlow',
    inputSchema: PersonalizedGreetingInputSchema,
    outputSchema: PersonalizedGreetingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
        throw new Error("The AI model did not return a valid output.");
    }
    return output;
  }
);
