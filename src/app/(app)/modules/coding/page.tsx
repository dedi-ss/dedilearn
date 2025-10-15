
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { slugify } from "@/lib/utils";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

export default function CodingModulesPage() {
  const firestore = useFirestore();
  const modulesQuery = useMemoFirebase(() => {
      if (!firestore) return null;
      return query(collection(firestore, "coding_modules"), orderBy("title"));
  }, [firestore]);

  const { data: codingModules, isLoading } = useCollection(modulesQuery);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          Coding Modules
        </h1>
        <p className="mt-2 text-muted-foreground">
          Master advanced programming concepts through hands-on lessons and projects.
        </p>
      </div>

      <div className="space-y-6">
        {isLoading && (
            Array.from({ length: 2 }).map((_, i) => (
                <Card key={i}>
                    <CardHeader>
                        <Skeleton className="h-8 w-1/2" />
                        <Skeleton className="mt-2 h-4 w-3/4" />
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </CardContent>
                </Card>
            ))
        )}
        {codingModules && codingModules.map((module: any) => (
          <Card key={module.id}>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{module.title}</CardTitle>
              <p className="pt-2 text-muted-foreground">{module.description}</p>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {module.lessons.map((lesson: any, index: number) => (
                  <AccordionItem value={`item-${index}`} key={lesson.title}>
                    <AccordionTrigger className="font-medium hover:no-underline">
                      <div className="flex items-center gap-4">
                        <BookOpen className="h-5 w-5 text-primary" />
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
                        <Link href={`/modules/coding/${slugify(lesson.title)}?moduleId=${module.id}`} passHref>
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
