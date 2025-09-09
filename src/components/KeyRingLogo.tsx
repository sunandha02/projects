import { KeyRound } from 'lucide-react';
import { cn } from '@/lib/utils';

export function KeyRingLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <KeyRound className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold text-foreground">KeyRing</h1>
    </div>
  );
}
