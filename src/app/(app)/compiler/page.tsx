import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Play } from "lucide-react";

export default function CompilerPage() {
  const placeholderCode = `def greet(name):
    """
    This function greets the person passed in as a parameter.
    """
    print("Hello, " + name + ". Welcome to CodeAI Academy!")

greet("Student")`;

  const placeholderOutput = `Hello, Student. Welcome to CodeAI Academy!
  
Execution finished.`

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          Code Compiler
        </h1>
        <p className="mt-2 text-muted-foreground">
          Write, compile, and run your Python code directly in the browser.
        </p>
      </div>

      <div className="grid h-full gap-6 md:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-headline text-2xl">Editor</CardTitle>
            <Button>
              <Play className="mr-2 h-4 w-4" />
              Run Code
            </Button>
          </CardHeader>
          <CardContent className="flex-1">
            <Textarea 
              placeholder="Write your Python code here..." 
              className="h-full min-h-[400px] resize-none"
              defaultValue={placeholderCode}
            />
          </CardContent>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Output</CardTitle>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="h-full min-h-[400px] w-full rounded-md bg-secondary/50 p-4">
              <pre className="text-sm text-secondary-foreground font-code whitespace-pre-wrap">
                {placeholderOutput}
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
