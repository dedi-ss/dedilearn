import { ModelBuilderClient } from "./model-builder-client";

export default function ModelBuilderPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          AI Model Builder
        </h1>
        <p className="mt-2 text-muted-foreground">
          A simplified interface to build and train basic AI models for educational purposes.
        </p>
      </div>
      <ModelBuilderClient />
    </div>
  );
}
