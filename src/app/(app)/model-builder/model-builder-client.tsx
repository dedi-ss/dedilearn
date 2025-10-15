
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { buildAIModel, AIModelBuilderOutput } from "@/ai/flows/ai-model-builder";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Box, Loader2, Wand2 } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  modelType: z.string().min(3, "Model type is required."),
  trainingDataDescription: z.string().min(10, "Data description is required."),
  learningObjective: z.string().min(10, "Learning objective is required."),
  successMetrics: z.string().min(10, "Success metrics are required."),
});

export function ModelBuilderClient() {
  const [generatedResult, setGeneratedResult] = useState<AIModelBuilderOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      modelType: "Image Classification",
      trainingDataDescription: "A dataset of 1000 images of cats and dogs, labeled 'cat' or 'dog'. Images are 128x128 pixels.",
      learningObjective: "Train a model to accurately classify whether an image contains a cat or a dog.",
      successMetrics: "Achieve over 95% accuracy on a validation set of 200 images.",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedResult(null);
    try {
      const result = await buildAIModel(values);
      setGeneratedResult(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to get a response from the AI.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Describe Your AI Model</CardTitle>
          <CardDescription>
            Fill out the details below, and the AI will generate the necessary code and instructions for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="modelType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Model Type</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 'Linear Regression', 'Image Classification'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="learningObjective"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Learning Objective</FormLabel>
                      <FormControl>
                        <Input placeholder="What should the model learn to do?" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="trainingDataDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Training Data Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the data you will use to train the model." {...field} />
                    </FormControl>
                    <FormDescription>
                      Include format, source, and key features.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="successMetrics"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Success Metrics</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'Achieve 90% accuracy'" {...field} />
                    </FormControl>
                    <FormDescription>
                      How will you measure if the model is successful?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generate Model
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isLoading && (
        <div className="flex items-center justify-center rounded-lg border bg-card p-8 text-card-foreground">
          <div className="flex items-center gap-4 text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <div>
              <p className="text-lg font-semibold">Building your model...</p>
              <p>The AI is generating your code and instructions. This may take a moment.</p>
            </div>
          </div>
        </div>
      )}

      {generatedResult && (
        <div className="space-y-6">
            <h2 className="font-headline text-2xl font-semibold">Generated Model & Instructions</h2>
            <Alert>
              <Box className="h-4 w-4" />
              <AlertTitle>Generated Python Code</AlertTitle>
              <AlertDescription>
                This is the Python code for your model. You can copy it and run it in the Code Compiler.
              </AlertDescription>
            </Alert>
            <CodeBlock code={generatedResult.modelCode} />
            
            <Alert>
                <AlertTitle>Setup Instructions</AlertTitle>
                <AlertDescription>
                    Follow these steps to set up your environment.
                </AlertDescription>
            </Alert>
            <CodeBlock code={generatedResult.setupInstructions} className="bg-transparent border-0 p-0"/>
            
            <Alert>
                <AlertTitle>Example Usage</AlertTitle>
                 <AlertDescription>
                    Here is how you can use your trained model.
                </AlertDescription>
            </Alert>
            <CodeBlock code={generatedResult.exampleUsage} />
        </div>
      )}
    </div>
  );
}
