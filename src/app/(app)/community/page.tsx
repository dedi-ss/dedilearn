import { communityPosts } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, PlusCircle } from "lucide-react";
import Image from "next/image";

export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
            Community Forum
          </h1>
          <p className="mt-2 text-muted-foreground">
            Ask questions, share ideas, and connect with your peers.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create New Post
        </Button>
      </div>

      <div className="space-y-6">
        {communityPosts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <Image src={post.avatar} alt={post.author} width={40} height={40} />
                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{post.author}</p>
                    <p className="text-sm text-muted-foreground">{post.timestamp}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MessageSquare className="h-4 w-4" />
                    <span>{post.replies}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
                <CardTitle className="mb-2 font-headline text-xl">{post.title}</CardTitle>
                <CardDescription className="line-clamp-2">{post.content}</CardDescription>
            </CardContent>
            <CardFooter>
                <Button variant="link" className="p-0">Read More</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
