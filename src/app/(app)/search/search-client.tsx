
"use client";

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { slugify } from '@/lib/utils';
import { BookOpen, BrainCircuit, Network, FileText, Loader2 } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

// Define consistent types
type Lesson = {
  title: string;
  description: string;
  duration: string;
};

type Module = {
  id: string;
  title: string;
  lessons: Lesson[];
};

type SearchResult = {
  lesson: Lesson;
  module: Module;
  moduleType: 'coding' | 'ai' | 'tkj';
};

const getLessonUrl = (result: SearchResult) => {
    const lessonSlug = slugify(result.lesson.title);
    if (result.moduleType === 'tkj') {
        return `/modules/tkj/${result.module.id}/${lessonSlug}/materi`;
    }
    return `/modules/${result.moduleType}/${lessonSlug}?moduleId=${result.module.id}`;
}

const getModuleTypeDetails = (moduleType: 'coding' | 'ai' | 'tkj') => {
    switch (moduleType) {
        case 'coding':
            return { name: 'Coding', icon: <BookOpen className="h-4 w-4" /> };
        case 'ai':
            return { name: 'AI', icon: <BrainCircuit className="h-4 w-4" /> };
        case 'tkj':
            return { name: 'TKJ', icon: <Network className="h-4 w-4" /> };
        default:
            return { name: 'Module', icon: <FileText className="h-4 w-4" /> };
    }
}

export function SearchClient() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const firestore = useFirestore();

  const codingModulesQuery = useMemoFirebase(() => firestore ? collection(firestore, 'coding_modules') : null, [firestore]);
  const aiModulesQuery = useMemoFirebase(() => firestore ? collection(firestore, 'ai_modules') : null, [firestore]);
  const tkjModulesQuery = useMemoFirebase(() => firestore ? collection(firestore, 'tkj_modules') : null, [firestore]);

  const { data: codingModules, isLoading: isLoadingCoding } = useCollection<Module>(codingModulesQuery);
  const { data: aiModules, isLoading: isLoadingAI } = useCollection<Module>(aiModulesQuery);
  const { data: tkjModules, isLoading: isLoadingTKJ } = useCollection<Module>(tkjModulesQuery);

  const searchResults = useMemo(() => {
    if (!query || isLoadingCoding || isLoadingAI || isLoadingTKJ) {
      return [];
    }

    const lowerCaseQuery = query.toLowerCase();
    const results: SearchResult[] = [];

    const searchInModules = (modules: Module[] | null, type: 'coding' | 'ai' | 'tkj') => {
      if (!modules) return;
      modules.forEach(module => {
        module.lessons.forEach(lesson => {
          if (
            lesson.title.toLowerCase().includes(lowerCaseQuery) ||
            lesson.description.toLowerCase().includes(lowerCaseQuery)
          ) {
            results.push({ lesson, module, moduleType: type });
          }
        });
      });
    };
    
    searchInModules(codingModules, 'coding');
    searchInModules(aiModules, 'ai');
    searchInModules(tkjModules, 'tkj');

    return results;
  }, [query, codingModules, aiModules, tkjModules, isLoadingCoding, isLoadingAI, isLoadingTKJ]);

  const isLoading = isLoadingCoding || isLoadingAI || isLoadingTKJ;

  if (!query) {
    return (
      <div className="text-center">
        <h1 className="font-headline text-2xl font-semibold">Mulai Mencari</h1>
        <p className="mt-2 text-muted-foreground">
          Gunakan bilah pencarian di bagian atas untuk menemukan pelajaran di seluruh Dedi Learn.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Mencari pelajaran...</p>
        </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          Hasil Pencarian untuk "{query}"
        </h1>
        <p className="mt-2 text-muted-foreground">
          {searchResults.length} hasil ditemukan.
        </p>
      </div>

      {searchResults.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-8 text-center">
            <CardHeader>
                <CardTitle>Tidak Ada Hasil Ditemukan</CardTitle>
                <CardDescription>Coba gunakan kata kunci lain untuk menemukan apa yang Anda cari.</CardDescription>
            </CardHeader>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {searchResults.map((result, index) => {
            const moduleDetails = getModuleTypeDetails(result.moduleType);
            return (
              <Card key={`${result.module.id}-${slugify(result.lesson.title)}-${index}`} className="flex flex-col">
                <CardHeader>
                   <div className="flex items-center justify-between">
                     <CardTitle className="font-headline text-xl">{result.lesson.title}</CardTitle>
                     <Badge variant="outline" className="flex items-center gap-1.5 whitespace-nowrap">
                        {moduleDetails.icon}
                        {moduleDetails.name}
                     </Badge>
                   </div>
                  <CardDescription className="line-clamp-2">{result.lesson.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                   <p className="text-sm text-muted-foreground">Dari modul: <strong>{result.module.title}</strong></p>
                </CardContent>
                <CardFooter>
                  <Link href={getLessonUrl(result)} className="w-full">
                    <Button className="w-full">Lihat Pelajaran</Button>
                  </Link>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  );
}
