import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Bot, BrainCircuit, Code, Box, Terminal, TrendingUp, Users, Network } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const featureCards = [
  {
    title: "Coding Modules",
    description: "Interactive lessons on functions, simulations, and more.",
    href: "/modules/coding",
    icon: <Code className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === 'coding-module'),
  },
  {
    title: "AI Modules",
    description: "Explore prompt engineering, AI ethics, and model building.",
    href: "/modules/ai",
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === 'ai-module'),
  },
  {
    title: "TKJ Modules",
    description: "Master computer and network engineering concepts.",
    href: "/modules/tkj",
    icon: <Network className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === 'tkj-module'),
  },
  {
    title: "Code Compiler",
    description: "Run and test your code directly in the browser.",
    href: "/compiler",
    icon: <Terminal className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === 'compiler'),
  },
    {
    title: "AI Code Assistant",
    description: "Get help and generate code snippets with our AI tool.",
    href: "/ai-assistant",
    icon: <Bot className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === 'ai-assistant'),
  },
  {
    title: "AI Model Builder",
    description: "Build and train basic AI models with a simple interface.",
    href: "/model-builder",
    icon: <Box className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === 'model-builder'),
  },
  {
    title: "Track Your Progress",
    description: "Monitor your learning journey and milestones.",
    href: "/progress",
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === 'progress-tracking'),
  },
    {
    title: "Community Forum",
    description: "Discuss concepts and collaborate with peers.",
    href: "/community",
    icon: <Users className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === 'community-forum'),
  },
];


export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          Welcome to CodeAI Academy
        </h1>
        <p className="mt-2 text-muted-foreground">
          Your journey into Coding and Artificial Intelligence starts here.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featureCards.map((feature) => (
          <Card key={feature.title} className="group flex transform flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            {feature.image && (
                <div className="overflow-hidden">
                    <Image
                        src={feature.image.imageUrl}
                        alt={feature.title}
                        width={600}
                        height={400}
                        className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={feature.image.imageHint}
                    />
                </div>
            )}
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                {feature.icon}
                <span className="font-headline text-xl">{feature.title}</span>
              </CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
                <Link href={feature.href} passHref>
                  <Button variant="outline" asChild>
                    <span>
                      Go to {feature.title.split(' ')[0]} <ArrowRight className="ml-2 inline h-4 w-4" />
                    </span>
                  </Button>
                </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
