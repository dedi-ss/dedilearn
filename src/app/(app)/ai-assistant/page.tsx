import { AiAssistantClient } from "./ai-assistant-client";

export default function AiAssistantPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          AI Code Assistant
        </h1>
        <p className="mt-2 text-muted-foreground">
          Use the power of AI to generate code, get explanations, and solve problems.
        </p>
      </div>
      <AiAssistantClient />
    </div>
  );
}
