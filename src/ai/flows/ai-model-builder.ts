'use server';

/**
 * @fileOverview Provides a simplified interface for students to build and train basic AI models.
 *
 * - buildAIModel - A function that handles the AI model building process.
 * - AIModelBuilderInput - The input type for the buildAIModel function.
 * - AIModelBuilderOutput - The return type for the buildAIModel function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIModelBuilderInputSchema = z.object({
  modelType: z
    .string()
    .describe("The type of AI model to build (e.g., linear regression, decision tree)."),
  trainingDataDescription: z
    .string()
    .describe("A description of the training data, including its format and source."),
  learningObjective: z
    .string()
    .describe("The learning objective or goal for the AI model."),
  successMetrics: z
    .string()
    .describe("The metrics used to measure the success of the AI model."),
});
export type AIModelBuilderInput = z.infer<typeof AIModelBuilderInputSchema>;

const AIModelBuilderOutputSchema = z.object({
  modelCode: z
    .string()
    .describe("The generated code for building and training the AI model (e.g., Python with TensorFlow.js). Ensure the code is well-commented to explain each step."),
  setupInstructions: z
    .string()
    .describe("Instructions for setting up the development environment and running the generated code, including any required libraries or dependencies."),
  exampleUsage: z
    .string()
    .describe("An example of how to use the trained AI model."),
});
export type AIModelBuilderOutput = z.infer<typeof AIModelBuilderOutputSchema>;

export async function buildAIModel(input: AIModelBuilderInput): Promise<AIModelBuilderOutput> {
  return aiModelBuilderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiModelBuilderPrompt',
  input: {schema: AIModelBuilderInputSchema},
  output: {schema: AIModelBuilderOutputSchema},
  prompt: `You are an AI model building assistant designed to help students create basic AI models for educational purposes.

You will generate code and instructions based on the student's input to build and train an AI model.

Model Type: {{{modelType}}}
Training Data Description: {{{trainingDataDescription}}}
Learning Objective: {{{learningObjective}}}
Success Metrics: {{{successMetrics}}}

Instructions:
1.  Generate code (e.g., Python with TensorFlow/scikit-learn) to build and train the AI model based on the provided information. Use comments to clearly explain each step of the code.
2.  Provide clear, step-by-step setup instructions for the development environment, including how to install any required libraries or dependencies (e.g., using 'pip install').
3.  Give a simple, clear example of how to use the trained AI model to make predictions or solve the intended problem.
4. The model and explanation should be simple and easy to understand for educational use cases.
5. Format the output sections clearly with headings (e.g., "Model Code", "Setup Instructions", "Example Usage").
`,
});

const aiModelBuilderFlow = ai.defineFlow(
  {
    name: 'aiModelBuilderFlow',
    inputSchema: AIModelBuilderInputSchema,
    outputSchema: AIModelBuilderOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
