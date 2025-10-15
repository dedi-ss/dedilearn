import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Loader2, UploadCloud, Cpu, Play } from "lucide-react";

const Step = ({ icon, title, description, children, status }: { icon: React.ReactNode, title: string, description: string, children: React.ReactNode, status: "active" | "completed" | "pending" }) => (
    <Card className={status === "pending" ? "opacity-50" : ""}>
        <CardHeader>
            <div className="flex items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${status === "completed" ? "bg-green-500/20 text-green-600" : "bg-primary/10 text-primary"}`}>
                    {status === "completed" ? <CheckCircle /> : icon}
                </div>
                <div>
                    <CardTitle className="font-headline text-2xl">{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </div>
            </div>
        </CardHeader>
        {status !== "pending" && <CardContent>{children}</CardContent>}
    </Card>
)

export default function ModelBuilderPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          AI Model Builder
        </h1>
        <p className="mt-2 text-muted-foreground">
          A simplified interface to build and train basic AI models for educational purposes.
        </p>
      </div>

      <div className="space-y-6">
        <Step 
            icon={<UploadCloud />} 
            title="Step 1: Upload Data" 
            description="Provide a CSV file with your training data."
            status="active"
        >
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="dataset">Dataset</Label>
            <Input id="dataset" type="file" />
            <p className="text-sm text-muted-foreground">Only .csv files are supported.</p>
          </div>
        </Step>

        <Step 
            icon={<Cpu />} 
            title="Step 2: Configure Model" 
            description="Choose the model type and set your parameters."
            status="active"
        >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="model-type">Model Type</Label>
                    <Select>
                        <SelectTrigger id="model-type">
                            <SelectValue placeholder="Select a model type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="classification">Classification</SelectItem>
                            <SelectItem value="regression" disabled>Regression (Coming Soon)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="target-column">Target Column</Label>
                    <Input id="target-column" placeholder="e.g., 'species' or 'is_spam'"/>
                </div>
            </div>
        </Step>

        <Step 
            icon={<Play />} 
            title="Step 3: Train & Evaluate" 
            description="Start the training process and see how your model performs."
            status="active"
        >
            <div className="space-y-4">
                <Button className="w-full md:w-auto">
                    <Play className="mr-2 h-4 w-4" /> Start Training
                </Button>
                <div className="space-y-2 pt-4">
                    <div className="flex justify-between">
                        <Label>Training Progress</Label>
                        <span className="text-sm text-muted-foreground">Epoch 5/10</span>
                    </div>
                    <Progress value={50} />
                </div>
                <div className="flex items-center gap-4 rounded-lg border bg-card p-4 text-card-foreground">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    <div>
                        <p className="font-semibold">Training in progress...</p>
                        <p className="text-sm text-muted-foreground">Estimated time remaining: 2 minutes</p>
                    </div>
                </div>
            </div>
        </Step>
      </div>
    </div>
  );
}
