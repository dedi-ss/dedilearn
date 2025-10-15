import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { aiModules } from "@/lib/data";
import { BrainCircuit, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { slugify } from "@/lib/utils";

export default function AiModulesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          Artificial Intelligence Modules
        </h1>
        <p className="mt-2 text-muted-foreground">
          Dive into the world of AI, from prompt engineering to building your own models.
        </p>
      </div>

      <div className="space-y-6">
        {aiModules.map((module) => (
          <Card key={module.id}>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{module.title}</CardTitle>
              <p className="pt-2 text-muted-foreground">{module.description}</p>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {module.lessons.map((lesson, index) => (
                  <AccordionItem value={`item-${index}`} key={lesson.title}>
                    <AccordionTrigger className="font-medium hover:no-underline">
                      <div className="flex items-center gap-4">
                        <BrainCircuit className="h-5 w-5 text-primary" />
                        <span>{lesson.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 pl-10">
                       <p className="text-muted-foreground">{lesson.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="mr-2 h-4 w-4" />
                          <span>Estimated duration: {lesson.duration}</span>
                        </div>
                        <Link href={`/modules/ai/${slugify(lesson.title)}?moduleId=${module.id}`} passHref>
                            <Button>Start Lesson</Button>
                        </Link>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
