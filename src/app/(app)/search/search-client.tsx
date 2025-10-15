
"use client";

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { codingModules } from '@/lib/data';
import { aiModules } from '@/lib/data';
import { tkjModules, type Module, type Lesson } from '@/lib/data-tkj';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { slugify } from '@/lib/utils';
import { BookOpen, BrainCircuit, Network, FileText } from 'lucide-react';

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

  const searchResults = useMemo(() => {
    if (!query) {
      return [];
    }

    const lowerCaseQuery = query.toLowerCase();
    const results: SearchResult[] = [];

    const searchInModules = (modules: Module[], type: 'coding' | 'ai' | 'tkj') => {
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
    
    // The type assertion for codingModules and aiModules is needed because they have a different `Lesson` type
    searchInModules(codingModules as unknown as Module[], 'coding');
    searchInModules(aiModules as unknown as Module[], 'ai');
    searchInModules(tkjModules, 'tkj');

    return results;
  }, [query]);

  if (!query) {
    return (
      <div className="text-center">
        <h1 className="font-headline text-2xl font-semibold">Mulai Mencari</h1>
        <p className="mt-2 text-muted-foreground">
          Gunakan bilah pencarian di bagian atas untuk menemukan pelajaran di seluruh CodeAI Academy.
        </p>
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
