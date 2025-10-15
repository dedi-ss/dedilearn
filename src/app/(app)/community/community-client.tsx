"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { communityPosts as initialPosts, type CommunityPost } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { MessageSquare, PlusCircle } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";

const postSchema = z.object({
  title: z.string().min(5, { message: "Judul harus lebih dari 5 karakter." }),
  content: z.string().min(10, { message: "Konten harus lebih dari 10 karakter." }),
});

export function CommunityClient() {
  const [posts, setPosts] = useState<CommunityPost[]>(initialPosts);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof postSchema>>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });

  function onSubmit(values: z.infer<typeof postSchema>) {
    const newPost: CommunityPost = {
      id: `post${posts.length + 1}`,
      author: "Student",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: values.title,
      timestamp: "Baru saja",
      replies: 0,
      content: values.content,
    };

    setPosts([newPost, ...posts]);
    form.reset();
    setIsDialogOpen(false);
    toast({
      title: "Postingan Berhasil Dibuat!",
      description: "Postingan baru Anda telah ditambahkan ke forum.",
    });
  }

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
            <Button>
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
        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <Image
                      src={post.avatar}
                      alt={post.author}
                      width={40}
                      height={40}
                    />
                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{post.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {post.timestamp}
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
              <CardDescription className="line-clamp-2">
                {post.content}
              </CardDescription>
            </CardContent>
            <CardFooter>
              <Button variant="link" className="p-0">
                Baca Selengkapnya
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
