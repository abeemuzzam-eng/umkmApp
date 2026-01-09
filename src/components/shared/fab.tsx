import { Plus } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FabProps extends ButtonProps {
  icon?: React.ReactNode;
}

export function Fab({ className, icon, ...props }: FabProps) {
  return (
    <Button
      className={cn(
        'fixed bottom-20 right-4 z-40 h-16 w-16 rounded-full p-0 shadow-lg',
        className
      )}
      {...props}
    >
      {icon || <Plus className="h-8 w-8" />}
    </Button>
  );
}
