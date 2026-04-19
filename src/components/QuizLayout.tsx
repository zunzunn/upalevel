import { Logo } from "@/components/Logo";
import { BackButton } from "./BackButton";
import { cn } from "@/lib/utils";

export function QuizLayout({ children, className }: { children: React.ReactNode; className?: string; }) {
  return (
    <div className={cn("flex min-h-screen flex-col bg-background font-body text-foreground", className)}>
      <header className="flex items-center justify-between py-6 px-4">
        <Logo />
        <BackButton />
      </header>
      <main className="flex flex-1 items-start justify-center pt-4 pb-16 px-4 sm:pt-8 sm:px-6 lg:pt-12 lg:px-8">
        <div className="w-full max-w-2xl">
          {children}
        </div>
      </main>
    </div>
  );
}
