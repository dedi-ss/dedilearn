import { CompilerClient } from "./compiler-client";

export default function CompilerPage() {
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
      <CompilerClient />
    </div>
  );
}
