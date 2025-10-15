'use server';

/**
 * @fileOverview An AI-powered Python code runner that executes code and returns the output.
 *
 * - runPythonCode - A function that handles the code execution process.
 * - RunPythonCodeInput - The input type for the runPythonCode function.
 * - RunPythonCodeOutput - The return type for the runPythonCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RunPythonCodeInputSchema = z.object({
  code: z.string().describe('The Python code to execute.'),
});
export type RunPythonCodeInput = z.infer<typeof RunPythonCodeInputSchema>;

const RunPythonCodeOutputSchema = z.object({
  output: z.string().describe('The output of the executed Python code.'),
});
export type RunPythonCodeOutput = z.infer<typeof RunPythonCodeOutputSchema>;

export async function runPythonCode(input: RunPythonCodeInput): Promise<RunPythonCodeOutput> {
  return runPythonCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'runPythonCodePrompt',
  input: {schema: RunPythonCodeInputSchema},
  output: {schema: RunPythonCodeOutputSchema},
  prompt: `You are a Python interpreter. Execute the following Python code and return only the standard output. Do not provide any explanation or commentary.

Code:
\'\'\'python
{{{code}}}
\'\'\'

Simulate the output of the code as if it were run in a terminal.
`,
});

const runPythonCodeFlow = ai.defineFlow(
  {
    name: 'runPythonCodeFlow',
    inputSchema: RunPythonCodeInputSchema,
    outputSchema: RunPythonCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
