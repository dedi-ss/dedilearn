
"use client";

import { codingModules, aiModules, type Module, type Lesson } from "@/lib/data";
import { notFound, useSearchParams } from "next/navigation";
import { LessonClient } from "./lesson-client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

type LessonPageParams = {
  params: {
    moduleType: string;
    lessonSlug: string;
  };
};


const getModuleData = (moduleType: string) => {
    switch (moduleType) {
        case 'coding':
            return { modules: codingModules, name: "Coding Modules"};
        case 'ai':
            return { modules: aiModules, name: "AI Modules"};
        default:
            return null;
    }
}

export default function LessonPage({ params }: LessonPageParams) {
  const { moduleType, lessonSlug } = params;
  const searchParams = useSearchParams();
  const moduleId = searchParams.get('moduleId');

  const moduleData = getModuleData(moduleType);

  if (!moduleData || !moduleId) {
    notFound();
  }
  
  const module = moduleData.modules.find(m => m.id === moduleId);
  const lesson = module?.lessons.find(l => l.title.toLowerCase().replace(/\s+/g, '-') === lessonSlug);
  
  if (!lesson || !module) {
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

