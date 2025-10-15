
"use client";

import { notFound, useParams, useSearchParams } from "next/navigation";
import { LessonClient } from "./lesson-client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

type LessonPageParams = {
  params: {
    moduleType: string;
    lessonSlug: string;
  };
};

const getModuleCollectionName = (moduleType: string) => {
    switch (moduleType) {
        case 'coding':
            return { collection: 'coding_modules', name: "Coding Modules"};
        case 'ai':
            return { collection: 'ai_modules', name: "AI Modules"};
        default:
            return null;
    }
}

export default function LessonPage({ params }: LessonPageParams) {
  const { moduleType, lessonSlug } = params;
  const searchParams = useSearchParams();
  const moduleId = searchParams.get('moduleId');
  const firestore = useFirestore();

  const moduleData = getModuleCollectionName(moduleType);

  const moduleRef = useMemoFirebase(() => {
    if (!firestore || !moduleData || !moduleId) return null;
    return doc(firestore, moduleData.collection, moduleId);
  }, [firestore, moduleData, moduleId]);

  const { data: module, isLoading } = useDoc(moduleRef);

  if (isLoading) {
    return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    );
  }

  if (!moduleData || !moduleId || !module) {
    notFound();
  }
  
  const lesson = module.lessons?.find((l: any) => l.title.toLowerCase().replace(/\s+/g, '-') === lessonSlug);
  
  if (!lesson) {
    notFound();
  }

  return (
    <div className="space-y-8">
       <div className="flex items-center justify-between">
         <Link href={`/modules/${moduleType}`}>
            <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Back to {moduleData.name}</Button>
        </Link>
        <div className="text-right">
            <p className="text-primary font-semibold">{module.title}</p>
        </div>
      </div>
      <LessonClient lesson={lesson} moduleType={moduleType} moduleId={moduleId} lessonId={lessonSlug} />
    </div>
  );
}
