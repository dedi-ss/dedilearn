
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, FileText, FlaskConical, Network, PlayCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { slugify } from "@/lib/utils";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

export default function TkjModulesPage() {
  const firestore = useFirestore();
  const modulesQuery = useMemoFirebase(() => {
      if (!firestore) return null;
      return query(collection(firestore, "tkj_modules"), orderBy("title"));
  }, [firestore]);

  const { data: tkjModules, isLoading } = useCollection(modulesQuery);


  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          Modul Teknik Komputer dan Jaringan
        </h1>
        <p className="mt-2 text-muted-foreground">
          Kuasai kompetensi teknis mendalam di bidang jaringan komputer, dari perencanaan hingga administrasi sistem.
        </p>
      </div>

      <div className="space-y-6">
        {isLoading && (
             Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Skeleton className="h-12 w-12 rounded-full" />
                            <div className="space-y-1">
                                <Skeleton className="h-7 w-72" />
                                <Skeleton className="h-4 w-96" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </CardContent>
                </Card>
            ))
        )}
        {tkjModules && tkjModules.map((module: any) => (
          <Card key={module.id}>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Network className="h-6 w-6" />
                    </div>
                    <div>
                        <CardTitle className="font-headline text-2xl">{module.title}</CardTitle>
                        <p className="pt-1 text-sm text-muted-foreground">{module.description}</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {module.lessons.map((lesson: any) => (
                  <AccordionItem value={slugify(lesson.title)} key={lesson.title}>
                    <AccordionTrigger className="font-medium hover:no-underline">
                      <div className="flex items-center gap-4">
                        <BookOpen className="h-5 w-5 text-primary" />
                        <span>{lesson.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 pl-10">
                      <p className="text-muted-foreground">{lesson.description}</p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="mr-2 h-4 w-4" />
                        <span>Estimasi durasi: {lesson.duration}</span>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Link href={`/modules/tkj/${module.id}/${slugify(lesson.title)}/materi`} passHref>
                            <Button variant="outline" size="sm" asChild>
                                <span><FileText className="mr-2 h-4 w-4" />Materi Ajar</span>
                            </Button>
                        </Link>
                         <Link href={`/modules/tkj/${module.id}/${slugify(lesson.title)}/praktikum`} passHref>
                            <Button variant="outline" size="sm" asChild>
                                <span><FlaskConical className="mr-2 h-4 w-4" />Praktikum</span>
                            </Button>
                        </Link>
                         <Link href={`/modules/tkj/${module.id}/${slugify(lesson.title)}/simulasi`} passHref>
                            <Button variant="outline" size="sm" asChild>
                                <span><PlayCircle className="mr-2 h-4 w-4" />Simulasi</span>
                            </Button>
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
