
"use client";

import { useMemo, useState } from "react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { collection, serverTimestamp, query, where } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CodeBlock } from "@/components/code-block";

// Define a consistent Lesson type
export type Lesson = {
  title: string;
  duration: string;
  description: string;
  content: string;
};

interface LessonClientProps {
  lesson: Lesson;
  moduleType: string;
  moduleId: string;
  lessonId: string;
}

export function LessonClient({ lesson, moduleType, moduleId, lessonId }: LessonClientProps) {
  const { user } = useUser();
  const firestore = useFirestore();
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
        title: "You must be logged in",
        description: "Please log in to save your progress.",
      });
      return;
    }

    if (isCompleted) {
        toast({
            title: "Already Completed",
            description: "You have already marked this lesson as complete.",
        });
        return;
    }

    setIsSubmitting(true);
    const progressRef = collection(firestore, `users/${user.uid}/progress`);
    const progressDoc = {
      userId: user.uid,
      moduleId,
      moduleType,
      lessonId,
      completed: true,
      timestamp: serverTimestamp(),
    };

    try {
        addDocumentNonBlocking(progressRef, progressDoc);
        toast({
            title: "Lesson Completed!",
            description: `You've completed "${lesson.title}".`,
        });
    } catch(e) {
        console.error(e);
        toast({
            variant: "destructive",
            title: "An error occurred",
            description: "Could not save your progress. Please try again.",
        });
    } finally {
        setIsSubmitting(false);
    }
  };
  
  const renderContent = (content: string) => {
    if (!content) return <p>This lesson's content is not available.</p>;
    const parts = content.split(/(```[\s\S]*?```)/g);
    return parts.map((part, index) => {
      if (part.startsWith("```")) {
        const code = part.replace(/```(python\n|)/g, "").replace(/```/g, "");
        return <CodeBlock key={index} code={code} />;
      }
      return part.split('\\n').map((line, i) => <p key={`${index}-${i}`}>{line}</p>);
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">{lesson.title}</CardTitle>
        <CardDescription>{lesson.description}</CardDescription>
      </CardHeader>
      <CardContent className="prose prose-lg max-w-none dark:prose-invert">
        {renderContent(lesson.content)}
      </CardContent>
      <CardFooter>
        <Button onClick={handleCompleteLesson} disabled={isLoadingProgress || isSubmitting || !!isCompleted}>
          {isLoadingProgress ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : null}
          {isCompleted ? <><CheckCircle className="mr-2 h-4 w-4" /> Completed</> : null}
          {!isSubmitting && !isCompleted && !isLoadingProgress ? 'Mark as Complete' : ''}
        </Button>
      </CardFooter>
    </Card>
  );
}
