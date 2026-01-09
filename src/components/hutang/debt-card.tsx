'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Debt } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Trash2 } from 'lucide-react';

interface DebtCardProps {
  debt: Debt;
  onStatusChange: (debt: Debt, isPaid: boolean) => void;
  onDelete: (debtId: string) => void;
}

export function DebtCard({ debt, onStatusChange, onDelete }: DebtCardProps) {
    
  return (
    <Card className={cn('transition-opacity', debt.isPaid && 'opacity-60')}>
      <CardHeader>
        <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{debt.customerName}</CardTitle>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Hapus Catatan Hutang?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Anda yakin ingin menghapus catatan hutang dari {debt.customerName}?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Batal</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onDelete(debt.id)}>Hapus</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </div>
        <CardDescription>
            {new Date(debt.date).toLocaleDateString('id-ID', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
            })}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-2xl font-bold text-primary">{formatCurrency(debt.amount)}</p>
        {debt.description && <p className="text-muted-foreground">{debt.description}</p>}
        <div className="flex items-center justify-between rounded-lg border p-3">
          <Label htmlFor={`status-${debt.id}`} className={cn("font-bold", debt.isPaid ? 'text-green-600' : 'text-red-600')}>
            {debt.isPaid ? 'Lunas' : 'Belum Lunas'}
          </Label>
          <Switch
            id={`status-${debt.id}`}
            checked={debt.isPaid}
            onCheckedChange={(checked) => onStatusChange(debt, checked)}
            aria-label="Status Lunas"
          />
        </div>
      </CardContent>
    </Card>
  );
}
