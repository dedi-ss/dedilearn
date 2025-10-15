
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { chartData, progressData, completionOverviewData } from "@/lib/data";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell, Legend } from "recharts";
import { ChartConfig, ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const chartConfig = {
  Coding: {
    label: "Coding",
    color: "hsl(var(--primary))",
  },
  AI: {
    label: "AI",
    color: "hsl(var(--accent))",
  },
  completed: {
    label: "Completed",
  },
} satisfies ChartConfig

const COLORS = ["hsl(var(--primary))", "hsl(var(--accent))"];

export default function ProgressPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          Your Progress
        </h1>
        <p className="mt-2 text-muted-foreground">
          Track your learning journey, completed modules, and achievements.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Monthly Learning Activity</CardTitle>
            <p className="pt-2 text-sm text-muted-foreground">Number of lessons completed per month.</p>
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
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Completion Overview</CardTitle>
             <p className="pt-2 text-sm text-muted-foreground">Total modules completed in each category.</p>
          </CardHeader>
          <CardContent>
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
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<ChartTooltipContent hideLabel />} />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Coding Modules Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {progressData.coding.map((item) => (
              <div key={item.module}>
                <div className="mb-2 flex justify-between">
                  <span className="font-medium">{item.module}</span>
                  <span className="text-muted-foreground">{item.completed}%</span>
                </div>
                <Progress value={item.completed} aria-label={`${item.module} progress`} />
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">AI Modules Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {progressData.ai.map((item) => (
              <div key={item.module}>
                <div className="mb-2 flex justify-between">
                  <span className="font-medium">{item.module}</span>
                  <span className="text-muted-foreground">{item.completed}%</span>
                </div>
                <Progress value={item.completed} aria-label={`${item.module} progress`} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
