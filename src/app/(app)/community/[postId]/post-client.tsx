
"use client";

import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from 'date-fns';
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { notFound } from "next/navigation";


export function PostClient({ postId }: { postId: string }) {
  const firestore = useFirestore();

  const postRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, "forum_posts", postId);
  }, [firestore, postId]);

  const { data: post, isLoading: isLoadingPost, error } = useDoc(postRef);

  const formatTimestamp = (timestamp: any) => {
    if (!timestamp) return 'just now';
    const date = timestamp.toDate();
    return `${formatDistanceToNow(date)} ago`;
  };

  if (isLoadingPost) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-[250px]" />
                        <Skeleton className="h-4 w-[200px]" />
                    </div>
                </div>
                 <Skeleton className="h-8 w-3/4 mt-4" />
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[300px]" />
            </CardContent>
        </Card>
    )
  }

  if (!post && !isLoadingPost) {
    notFound();
  }
  
  if (error) {
    return <Card><CardHeader><CardTitle>Error</CardTitle><CardDescription>Could not load post.</CardDescription></CardHeader></Card>
  }


  return (
    <div className="space-y-6">
        <Link href="/community">
            <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Kembali ke Forum
            </Button>
        </Link>
        <Card>
            {post && (
                <>
                    <CardHeader>
                        <CardTitle className="font-headline text-3xl">{post.title}</CardTitle>
                        <div className="flex items-center gap-4 pt-4">
                            <Avatar>
                                <AvatarFallback>{post.authorName?.charAt(0) || 'A'}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{post.authorName}</p>
                                <p className="text-sm text-muted-foreground">
                                    Diposting {formatTimestamp(post.timestamp)}
                                </p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="prose prose-lg max-w-none dark:prose-invert">
                        {post.content.split('\\n').map((paragraph: string, index: number) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </CardContent>
                </>
            )}
        </Card>
    </div>
  );
}
