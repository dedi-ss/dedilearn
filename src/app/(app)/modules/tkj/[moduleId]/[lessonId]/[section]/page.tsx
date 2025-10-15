

"use client";

import { slugify } from "@/lib/utils";
import { notFound, useParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, FlaskConical, PlayCircle, Network, ListChecks, ArrowLeft, ArrowRight, UploadCloud, Server, Route, ShieldCheck, Layers, CheckCircle, Loader2 } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import Link from "next/link";
import { InteractiveSimulation } from "./interactive-simulation";
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { collection, serverTimestamp, query, where, doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { useMemo, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

type Lesson = {
  title: string;
  duration: string;
  description: string;
  content_materi?: {
      tujuan: string;
      videoUrl: string;
      pokokBahasan: string;
      bahasanList: string[];
  };
  content_praktikum?: {
      title: string;
      description: string;
      steps: { title: string; description: string; code?: string; }[];
  };
  content_simulasi?: {
      type: 'interactive-topology' | 'subnet-calculator' | 'vlsm-designer' | 'flow-visualizer' | 'vlan-config' | 'dhcp-dns-process';
  }
};

type Module = {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
};

// Helper function to get YouTube embed URL
const getYoutubeEmbedUrl = (url: string) => {
  if (!url) return "";
  try {
    const videoId = new URL(url).searchParams.get("v");
    return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
  } catch (error) {
    console.error("Invalid YouTube URL:", url);
    return "";
  }
};

const MateriContent = ({ lesson }: { lesson: Lesson }) => {
    const content = lesson.content_materi;
    if (!content) return <p>Materi untuk pelajaran ini tidak tersedia.</p>;

    return (
        <div className="prose prose-lg max-w-none dark:prose-invert">
            <h3>Tujuan Pembelajaran</h3>
            <p>{content.tujuan}</p>
            
            {content.videoUrl && (
                <>
                    <h3>Video Pembelajaran</h3>
                    <div className="aspect-video w-full overflow-hidden rounded-lg border">
                        <iframe
                        className="h-full w-full"
                        src={getYoutubeEmbedUrl(content.videoUrl)}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        ></iframe>
                    </div>
                </>
            )}

            <h3>Pokok Bahasan</h3>
            <p>{content.pokokBahasan}</p>
            <ul>
                {content.bahasanList.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    )
};

const PraktikumContent = ({ lesson }: { lesson: Lesson }) => {
    const content = lesson.content_praktikum;
    if (!content) return <p>Praktikum untuk pelajaran ini tidak tersedia.</p>;

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>{content.title}</CardTitle>
                    <CardDescription>{content.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {content.steps.map((step, index) => (
                        <div key={index}>
                            <h3 className="font-semibold">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>
                            {step.code && <CodeBlock code={step.code} className="mt-2"/>}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    )
};

const SimulasiContent = ({ lesson }: { lesson: Lesson }) => {
    const content = lesson.content_simulasi;
    if (!content) return <p>Simulasi untuk pelajaran ini tidak tersedia.</p>;

    switch (content.type) {
        case 'interactive-topology':
            return <InteractiveSimulation />;
        case 'subnet-calculator':
             return (
               <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-center">Kalkulator Subnetting Interaktif</h2>
                    <p className="text-muted-foreground text-center">Masukkan alamat IP dan notasi CIDR untuk melihat detail subnet secara otomatis.</p>
                    <Card className="max-w-md mx-auto">
                      <CardContent className="pt-6">
                        <div className="space-y-4">
                           <div className="space-y-2">
                              <label htmlFor="ip-address" className="text-sm font-medium">Alamat IP</label>
                              <input id="ip-address" placeholder="Contoh: 192.168.1.1" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                            </div>
                            <div className="space-y-2">
                               <label htmlFor="cidr" className="text-sm font-medium">Notasi CIDR</label>
                               <input id="cidr" placeholder="Contoh: /24" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"/>
                            </div>
                            <Button className="w-full">Hitung</Button>
                        </div>
                      </CardContent>
                    </Card>
                </div>
            );
        // ... other simulation types
        default:
            return (
                <div className="text-center text-muted-foreground">
                  <FileText className="mx-auto h-12 w-12" />
                  <h3 className="mt-4 text-lg font-semibold">Konten Segera Hadir</h3>
                  <p>Simulasi untuk bagian ini sedang dalam pengembangan.</p>
                </div>
              );
    }
};


const getSectionContent = (section: string, lesson: Lesson) => {
  switch(section) {
    case 'materi':
      return <MateriContent lesson={lesson} />;
    case 'praktikum':
      return <PraktikumContent lesson={lesson} />;
    case 'simulasi':
      return <SimulasiContent lesson={lesson} />;
    default:
      return (
        <div className="text-center text-muted-foreground">
          <FileText className="mx-auto h-12 w-12" />
          <h3 className="mt-4 text-lg font-semibold">Konten Segera Hadir</h3>
          <p>Materi untuk bagian ini sedang dalam pengembangan.</p>
        </div>
      );
  }
};


export default function LessonSectionPage() {
  const params = useParams();
  const { moduleId, lessonId, section } = params;
  const firestore = useFirestore();

  if (typeof moduleId !== 'string' || typeof lessonId !== 'string' || typeof section !== 'string' || !['materi', 'praktikum', 'simulasi'].includes(section)) {
    notFound();
  }

  const moduleRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'tkj_modules', moduleId);
  }, [firestore, moduleId]);

  const { data: module, isLoading: isLoadingModule } = useDoc<Module>(moduleRef);

  const lesson: Lesson | undefined = useMemo(() => {
    return module?.lessons.find(
      (l) => slugify(l.title) === lessonId
    );
  }, [module, lessonId]);
  
  const { user } = useUser();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const progressQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
        collection(firestore, `users/${user.uid}/progress`), 
        where("lessonId", "==", lessonId),
        where("moduleId", "==", moduleId)
    );
  }, [firestore, user, lessonId, moduleId]);

  const { data: progressData, isLoading: isLoadingProgress } = useCollection(progressQuery);

  const isCompleted = useMemo(() => {
    return progressData && progressData.length > 0 && progressData[0].completed;
  }, [progressData]);

  const handleCompleteLesson = async () => {
    if (!user || !firestore) {
      toast({
        variant: "destructive",
        title: "Anda harus login",
        description: "Silakan login untuk menyimpan progres Anda.",
      });
      return;
    }

    if (isCompleted) {
        toast({
            title: "Pelajaran Sudah Selesai",
            description: "Anda sudah pernah menandai pelajaran ini sebagai selesai.",
        });
        return;
    }

    setIsSubmitting(true);
    const progressRef = collection(firestore, `users/${user.uid}/progress`);
    const progressDoc = {
      userId: user.uid,
      moduleId,
      moduleType: 'tkj',
      lessonId,
      completed: true,
      timestamp: serverTimestamp(),
    };

    try {
        addDocumentNonBlocking(progressRef, progressDoc);
        toast({
            title: "Pelajaran Selesai!",
            description: `Anda telah menyelesaikan "${lesson?.title}".`,
        });
    } catch(e) {
        console.error(e);
        toast({
            variant: "destructive",
            title: "Terjadi kesalahan",
            description: "Tidak dapat menyimpan progres Anda. Silakan coba lagi.",
        });
    } finally {
        setIsSubmitting(false);
    }
  };


  if (isLoadingModule) {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <Skeleton className="h-10 w-48" />
                <div className="text-right">
                    <Skeleton className="h-5 w-32 mb-2" />
                    <Skeleton className="h-9 w-64" />
                </div>
            </div>
            <Card>
                <CardHeader><Skeleton className="h-12 w-full" /></CardHeader>
                <CardContent className="min-h-[400px]">
                    <Skeleton className="h-full w-full" />
                </CardContent>
                <CardFooter className="flex-col items-stretch gap-4">
                    <Skeleton className="h-10 w-full" />
                    <div className="flex justify-between">
                        <Skeleton className="h-10 w-32" />
                        <Skeleton className="h-10 w-48" />
                    </div>
                </CardFooter>
            </Card>
        </div>
    )
  }

  if (!module || !lesson) {
    notFound();
  }
  
  const sections = [
    { id: 'materi', label: 'Materi Ajar', icon: <FileText className="mr-2 h-5 w-5" /> },
    { id: 'praktikum', label: 'Praktikum', icon: <FlaskConical className="mr-2 h-5 w-5" /> },
    { id: 'simulasi', label: 'Simulasi', icon: <PlayCircle className="mr-2 h-5 w-5" /> }
  ];

  const currentSectionIndex = sections.findIndex(s => s.id === section);

  return (
    <div className="space-y-8">
       <div className="flex items-center justify-between">
         <Link href={`/modules/tkj`}>
            <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke Modul</Button>
        </Link>
        <div className="text-right">
            <p className="text-primary font-semibold">{module.title}</p>
            <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
            {lesson.title}
            </h1>
        </div>
      </div>
      
       <Card>
        <CardHeader>
             <div className="flex space-x-1 rounded-md bg-muted p-1">
                {sections.map(s => (
                     <Link href={`/modules/tkj/${module?.id}/${slugify(lesson.title)}/${s.id}`} key={s.id} className="w-full">
                        <Button variant={section === s.id ? "default" : "ghost"} className="w-full justify-center">
                            {s.icon} {s.label}
                        </Button>
                    </Link>
                ))}
            </div>
        </CardHeader>
        <CardContent className="min-h-[400px]">
          {getSectionContent(section as string, lesson)}
        </CardContent>
         <CardFooter className="flex-col items-stretch gap-4">
             <Button onClick={handleCompleteLesson} disabled={isLoadingProgress || isSubmitting || !!isCompleted}>
                {isLoadingProgress ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Menyimpan...</> : null}
                {isCompleted ? <><CheckCircle className="mr-2 h-4 w-4" /> Selesai</> : null}
                {!isSubmitting && !isCompleted && !isLoadingProgress ? 'Tandai Pelajaran Selesai' : ''}
            </Button>
             <div className="flex justify-between">
                {currentSectionIndex > 0 ? (
                    <Link href={`/modules/tkj/${moduleId}/${lessonId}/${sections[currentSectionIndex - 1].id}`}>
                        <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> {sections[currentSectionIndex - 1].label}</Button>
                    </Link>
                ) : <div />}
                {currentSectionIndex < sections.length - 1 ? (
                    <Link href={`/modules/tkj/${moduleId}/${lessonId}/${sections[currentSectionIndex + 1].id}`}>
                        <Button>Lanjut ke {sections[currentSectionIndex + 1].label} <ArrowRight className="ml-2 h-4 w-4" /></Button>
                    </Link>
                ) : <div />}
            </div>
        </CardFooter>
      </Card>
    </div>
  );
}
