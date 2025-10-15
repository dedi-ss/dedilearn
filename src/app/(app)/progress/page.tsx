
"use client"

import { useMemo } from "react";
import { useCollection, useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { chartData, codingModules, aiModules } from "@/lib/data";
import { tkjModules } from "@/lib/data-tkj";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell, Legend } from "recharts";
import { ChartConfig, ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { Skeleton } from "@/components/ui/skeleton";

const chartConfig = {
  Coding: {
    label: "Coding",
    color: "hsl(var(--primary))",
  },
  AI: {
    label: "AI",
    color: "hsl(var(--accent))",
  },
  TKJ: {
    label: "TKJ",
    color: "hsl(var(--chart-3))",
  },
  completed: {
    label: "Completed",
  },
} satisfies ChartConfig;

const COLORS = ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--chart-3))"];

export default function ProgressPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const progressQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, `users/${user.uid}/progress`));
  }, [firestore, user]);

  const { data: userProgress, isLoading: isLoadingProgress } = useCollection(progressQuery);

  const calculateProgress = (modules: any[], moduleType: 'coding' | 'ai' | 'tkj') => {
    if (!userProgress) return [];
    return modules.map(module => {
      const completedLessons = userProgress.filter(p => p.moduleId === module.id && p.moduleType === moduleType && p.completed).length;
      const totalLessons = module.lessons.length;
      const completionPercentage = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
      return {
        module: module.title,
        completed: Math.round(completionPercentage),
      };
    });
  };

  const { codingProgress, aiProgress, tkjProgress, completionOverviewData } = useMemo(() => {
    if (!userProgress) {
        return {
            codingProgress: codingModules.map(m => ({ module: m.title, completed: 0 })),
            aiProgress: aiModules.map(m => ({ module: m.title, completed: 0 })),
            tkjProgress: tkjModules.map(m => ({ module: m.title, completed: 0 })),
            completionOverviewData: [
                { name: 'Coding', value: 0, fill: 'var(--color-Coding)' },
                { name: 'AI', value: 0, fill: 'var(--color-AI)' },
                { name: 'TKJ', value: 0, fill: 'var(--color-TKJ)' },
            ]
        }
    }
    
    const coding = calculateProgress(codingModules, 'coding');
    const ai = calculateProgress(aiModules, 'ai');
    const tkj = calculateProgress(tkjModules, 'tkj');

    const totalCodingModules = codingModules.length;
    const totalAiModules = aiModules.length;
    const totalTkjModules = tkjModules.length;

    const completedCodingModules = coding.filter(p => p.completed === 100).length;
    const completedAiModules = ai.filter(p => p.completed === 100).length;
    const completedTkjModules = tkj.filter(p => p.completed === 100).length;
    
    const overview = [
        { name: 'Coding', value: completedCodingModules, fill: 'var(--color-Coding)' },
        { name: 'AI', value: completedAiModules, fill: 'var(--color-AI)' },
        { name: 'TKJ', value: completedTkjModules, fill: 'var(--color-TKJ)' },
    ].filter(item => item.value > 0);


    return {
      codingProgress: coding,
      aiProgress: ai,
      tkjProgress: tkj,
      completionOverviewData: overview.length > 0 ? overview : [{ name: "Belum ada progres", value: 1, fill: "hsl(var(--muted))" }],
    };
  }, [userProgress]);

  const isLoading = isUserLoading || isLoadingProgress;


  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          Progres Belajar Anda
        </h1>
        <p className="mt-2 text-muted-foreground">
          Lacak perjalanan belajar Anda, modul yang telah selesai, dan pencapaian Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Aktivitas Belajar Bulanan</CardTitle>
            <p className="pt-2 text-sm text-muted-foreground">Jumlah pelajaran yang diselesaikan per bulan.</p>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                  />
                  <YAxis />
                  <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />
                  <Bar dataKey="Coding" fill="var(--color-Coding)" radius={4} />
                  <Bar dataKey="AI" fill="var(--color-AI)" radius={4} />
                   <Bar dataKey="TKJ" fill="var(--color-TKJ)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Ikhtisar Penyelesaian</CardTitle>
             <p className="pt-2 text-sm text-muted-foreground">Total modul yang diselesaikan di setiap kategori.</p>
          </CardHeader>
          <CardContent>
             {isLoading ? (
                <div className="flex h-[300px] w-full items-center justify-center">
                    <Skeleton className="h-[200px] w-[200px] rounded-full" />
                </div>
            ) : (
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <ResponsiveContainer>
                    <PieChart>
                        <Pie
                            data={completionOverviewData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        >
                            {completionOverviewData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill || COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<ChartTooltipContent hideLabel />} />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </ChartContainer>
            )}
          </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Progres Modul Coding</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)
            ) : (
                codingProgress.map((item) => (
                <div key={item.module}>
                    <div className="mb-2 flex justify-between">
                    <span className="font-medium">{item.module}</span>
                    <span className="text-muted-foreground">{item.completed}%</span>
                    </div>
                    <Progress value={item.completed} aria-label={`${item.module} progress`} />
                </div>
                ))
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Progres Modul AI</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)
            ) : (
                aiProgress.map((item) => (
                <div key={item.module}>
                    <div className="mb-2 flex justify-between">
                    <span className="font-medium">{item.module}</span>
                    <span className="text-muted-foreground">{item.completed}%</span>
                    </div>
                    <Progress value={item.completed} aria-label={`${item.module} progress`} />
                </div>
                ))
            )}
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Progres Modul TKJ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)
            ) : (
                tkjProgress.map((item) => (
                <div key={item.module}>
                    <div className="mb-2 flex justify-between">
                    <span className="font-medium">{item.module}</span>
                    <span className="text-muted-foreground">{item.completed}%</span>
                    </div>
                    <Progress value={item.completed} aria-label={`${item.module} progress`} />
                </div>
                ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
