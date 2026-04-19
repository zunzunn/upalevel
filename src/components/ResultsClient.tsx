"use client";

import { useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useQuizStore } from "@/hooks/use-quiz-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Download, CheckCircle } from "lucide-react";
import { toPng } from 'html-to-image';
import { useToast } from "@/hooks/use-toast";
import { ResultsChart } from "./ResultsChart";

export function ResultsClient() {
  const router = useRouter();
  const { results, userEmail, reset } = useQuizStore();
  const resultsRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!results) {
      router.replace('/start');
    }
  }, [results, router]);

  const handleStartOver = () => {
    reset();
    router.push('/');
  }

  const handleDownloadResults = useCallback(() => {
    if (resultsRef.current === null) {
      return;
    }

    toPng(resultsRef.current, { 
      cacheBust: true,
      backgroundColor: 'hsl(var(--background))'
    })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = 'life-energy-assessment-results.png';
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('oops, something went wrong!', err);
        toast({
          title: "Download Failed",
          description: "There was an error generating your results image. Please try again.",
          variant: "destructive",
        });
      });
  }, [resultsRef, toast]);

  if (!results) {
    return null;
  }

  const getBadgeClasses = (tier: string) => {
    switch (tier) {
      case 'thriving':
        return 'bg-chart-2 text-primary-foreground hover:bg-chart-2/90';
      case 'growing':
        return 'bg-primary text-primary-foreground hover:bg-primary/90';
      case 'needs_attention':
        return 'bg-chart-4 text-accent-foreground hover:bg-chart-4/90';
      case 'depleted':
        return 'bg-destructive text-destructive-foreground hover:bg-destructive/90';
      default:
        return 'bg-secondary text-secondary-foreground hover:bg-secondary/80';
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <div ref={resultsRef} className="p-4 md:p-8 space-y-8 bg-background">
        <Card className="text-center shadow-soft overflow-hidden">
          <CardHeader className="bg-muted/30">
            <CardTitle className="text-3xl font-headline">
              Your Life Energy Assessment Results
            </CardTitle>
            <CardDescription>A snapshot of your well-being for {userEmail}</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-muted-foreground max-w-2xl mx-auto">
              You've completed the assessment! Below is a breakdown of your energy levels across key life areas. Use these insights and tips to cultivate more balance and vitality.
            </p>
          </CardContent>
        </Card>
        
        <Card className="shadow-soft">
            <CardHeader>
                <CardTitle>Your Life Energy Wheel</CardTitle>
                <CardDescription>A visual summary of your scores across the 9 life areas.</CardDescription>
            </CardHeader>
            <CardContent>
                <ResultsChart results={results} />
            </CardContent>
        </Card>

        <div className="space-y-6">
          {results.map((areaResult) => (
            <Card key={areaResult.area_id} className="shadow-soft">
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                  <CardTitle>{areaResult.name}</CardTitle>
                  <div className="flex items-center gap-4">
                    <p className="text-3xl font-bold text-primary">{areaResult.score}%</p>
                    <Badge className={`capitalize px-4 py-1 text-sm font-bold ${getBadgeClasses(areaResult.tier)}`}>
                      {areaResult.tier.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
                <CardDescription className="pt-2 italic">
                  {areaResult.tierDescription}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Separator />
                <h4 className="font-semibold text-primary">Actionable Tips for You:</h4>
                <ul className="space-y-2">
                  {areaResult.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-4 print:hidden">
        <Button variant="ghost" onClick={handleStartOver}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Start Over
        </Button>
        <Button onClick={handleDownloadResults}>
            <Download className="mr-2 h-4 w-4" />
            Download Results
        </Button>
      </div>
    </div>
  );
}
