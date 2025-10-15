
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { collection, serverTimestamp, query, orderBy } from "firebase/firestore";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, PlusCircle, Loader2 } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from 'date-fns';
import Link from "next/link";


const postSchema = z.object({
  title: z.string().min(5, { message: "Judul harus lebih dari 5 karakter." }),
  content: z.string().min(10, { message: "Konten harus lebih dari 10 karakter." }),
});

export function CommunityClient() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "forum_posts"), orderBy("timestamp", "desc"));
  }, [firestore]);
  
  const { data: posts, isLoading: isLoadingPosts } = useCollection(postsQuery);

  const form = useForm<z.infer<typeof postSchema>>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });

  async function onSubmit(values: z.infer<typeof postSchema>) {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Anda harus login",
        description: "Silakan login untuk membuat postingan baru.",
      });
      return;
    }

    const newPost = {
      authorId: user.uid,
      authorName: user.displayName || user.email || "Anonymous",
      title: values.title,
      content: values.content,
      timestamp: serverTimestamp(),
      replies: 0,
    };

    if (!firestore) return;
    const postsCollection = collection(firestore, "forum_posts");
    addDocumentNonBlocking(postsCollection, newPost);

    form.reset();
    setIsDialogOpen(false);
    toast({
      title: "Postingan Berhasil Dibuat!",
      description: "Postingan baru Anda telah ditambahkan ke forum.",
    });
  }

  const formatTimestamp = (timestamp: any) => {
    if (!timestamp) return 'Baru saja';
    // The timestamp from Firestore might be a Firestore Timestamp object.
    // We convert it to a JavaScript Date object.
    const date = timestamp.toDate();
    return `${formatDistanceToNow(date)} ago`;
  };

  return (
    <>
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
            Forum Komunitas
          </h1>
          <p className="mt-2 text-muted-foreground">
            Tanyakan pertanyaan, bagikan ide, dan terhubung dengan rekan-rekan Anda.
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button disabled={isUserLoading || !user}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Buat Postingan Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Buat Postingan Baru</DialogTitle>
              <DialogDescription>
                Bagikan pemikiran atau pertanyaan Anda dengan komunitas.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Judul</FormLabel>
                      <FormControl>
                        <Input placeholder="Judul postingan Anda" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Konten</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tuliskan isi pikiran Anda di sini..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="secondary">
                      Batal
                    </Button>
                  </DialogClose>
                  <Button type="submit">Kirim</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-6">
        {isLoadingPosts && (
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[150px]" />
                    <Skeleton className="h-4 w-[100px]" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-5 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-full mt-1" />
              </CardContent>
              <CardFooter>
                  <Skeleton className="h-5 w-[120px]" />
              </CardFooter>
            </Card>
          ))
        )}
        {!isLoadingPosts && posts && posts.length === 0 && (
            <Card className="text-center">
                <CardHeader>
                    <CardTitle>Belum ada postingan</CardTitle>
                    <CardDescription>Jadilah yang pertama memulai diskusi!</CardDescription>
                </CardHeader>
            </Card>
        )}
        {!isLoadingPosts && posts && posts.map((post: any) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar>
                    {/* Placeholder for user avatar - could be fetched based on authorId */}
                    <AvatarFallback>{post.authorName?.charAt(0) || 'A'}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{post.authorName}</p>
                    <p className="text-sm text-muted-foreground">
                       {formatTimestamp(post.timestamp)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MessageSquare className="h-4 w-4" />
                  <span>{post.replies}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="mb-2 font-headline text-xl">
                {post.title}
              </CardTitle>
              <CardDescription className="line-clamp-2 text-base text-card-foreground">
                {post.content}
              </CardDescription>
            </CardContent>
            <CardFooter>
              <Link href={`/community/${post.id}`}>
                <Button variant="link" className="p-0">
                  Baca Selengkapnya
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
