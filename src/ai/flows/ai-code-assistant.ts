'use server';

/**
 * @fileOverview An AI-powered code assistant that provides code snippets and suggests improvements based on user prompts.
 *
 * - aiCodeAssistant - A function that handles the code assistance process.
 * - AiCodeAssistantInput - The input type for the aiCodeAssistant function.
 * - AiCodeAssistantOutput - The return type for the aiCodeAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCodeAssistantInputSchema = z.object({
  prompt: z.string().describe('The prompt for the code assistant.'),
  language: z.string().optional().describe('The programming language to use.'),
});
export type AiCodeAssistantInput = z.infer<typeof AiCodeAssistantInputSchema>;

const AiCodeAssistantOutputSchema = z.object({
  code: z.string().describe('The generated code snippet or suggestion.'),
});
export type AiCodeAssistantOutput = z.infer<typeof AiCodeAssistantOutputSchema>;

export async function aiCodeAssistant(input: AiCodeAssistantInput): Promise<AiCodeAssistantOutput> {
  return aiCodeAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCodeAssistantPrompt',
  input: {schema: AiCodeAssistantInputSchema},
  output: {schema: AiCodeAssistantOutputSchema},
  prompt: `You are an AI-powered code assistant. You will generate a code snippet or suggest improvements based on the user's prompt.

  Language: {{language}}
  Prompt: {{{prompt}}}
  \n  Here is the code snippet or suggestion:
  `,
});

const aiCodeAssistantFlow = ai.defineFlow(
  {
    name: 'aiCodeAssistantFlow',
    inputSchema: AiCodeAssistantInputSchema,
    outputSchema: AiCodeAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
