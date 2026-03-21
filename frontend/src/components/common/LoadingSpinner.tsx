import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
}

const LoadingSpinner = ({ message = 'Cargando...', fullScreen = false }: LoadingSpinnerProps) => {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center gap-3',
      fullScreen ? 'min-h-screen' : 'min-h-[200px]'
    )}>
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="font-body text-sm text-muted-foreground">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
