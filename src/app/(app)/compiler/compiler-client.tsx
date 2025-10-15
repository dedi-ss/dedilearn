"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Play } from "lucide-react";
import { runPythonCode } from "@/ai/flows/run-python-code";
import { useToast } from "@/hooks/use-toast";

export function CompilerClient() {
  const [code, setCode] = useState(`def greet(name):
    """
    This function greets the person passed in as a parameter.
    """
    print("Hello, " + name + ". Welcome to CodeAI Academy!")

greet("Student")`);
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleRunCode = async () => {
    setIsLoading(true);
    setOutput("");
    try {
      const result = await runPythonCode({ code });
      setOutput(result.output);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to run the code.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid h-full gap-6 md:grid-cols-2">
      <Card className="flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-headline text-2xl">Editor</CardTitle>
          <Button onClick={handleRunCode} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Play className="mr-2 h-4 w-4" />
            )}
            Run Code
          </Button>
        </CardHeader>
        <CardContent className="flex-1">
          <Textarea
            placeholder="Write your Python code here..."
            className="h-full min-h-[400px] resize-none"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </CardContent>
      </Card>
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Output</CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="h-full min-h-[400px] w-full rounded-md bg-secondary/50 p-4">
            {isLoading ? (
              <div className="flex items-center gap-4 text-muted-foreground">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                <p>Executing code...</p>
              </div>
            ) : (
              <pre className="text-sm text-secondary-foreground font-code whitespace-pre-wrap">
                {output || 'Click "Run Code" to see the output.'}
              </pre>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
