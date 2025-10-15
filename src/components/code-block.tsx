import { cn } from "@/lib/utils";

type CodeBlockProps = {
  code: string;
  className?: string;
};

export function CodeBlock({ code, className }: CodeBlockProps) {
  return (
    <div className={cn("rounded-md border bg-secondary/50 p-4", className)}>
      <pre className="overflow-x-auto">
        <code className="font-code text-sm text-secondary-foreground">{code}</code>
      </pre>
    </div>
  );
}
