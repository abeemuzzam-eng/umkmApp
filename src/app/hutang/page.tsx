'use client';

import { useState, useMemo } from 'react';
import { useData } from '@/contexts/data-context';
import { DebtCard } from '@/components/hutang/debt-card';
import { DebtSheet } from '@/components/hutang/debt-sheet';
import { Fab } from '@/components/shared/fab';
import type { Debt } from '@/lib/types';
import { Button } from '@/components/ui/button';

export default function HutangPage() {
  const { debts, updateDebt, deleteDebt } = useData();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'paid' | 'unpaid'>('unpaid');

  const handleStatusChange = (debt: Debt, isPaid: boolean) => {
    updateDebt({ ...debt, isPaid });
  };

  const sortedAndFilteredDebts = useMemo(() => {
    const sorted = [...debts].sort((a, b) => {
        if (a.isPaid !== b.isPaid) {
            return a.isPaid ? 1 : -1;
        }
        return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    if (filter === 'all') {
        return sorted;
    }
    return sorted.filter(d => filter === 'paid' ? d.isPaid : !d.isPaid);

  }, [debts, filter]);


  return (
    <>
      <div className="space-y-4">
        <div className="flex space-x-2">
            <Button size="sm" variant={filter === 'unpaid' ? 'default' : 'outline'} onClick={() => setFilter('unpaid')}>Belum Lunas</Button>
            <Button size="sm" variant={filter === 'paid' ? 'default' : 'outline'} onClick={() => setFilter('paid')}>Lunas</Button>
            <Button size="sm" variant={filter === 'all' ? 'default' : 'outline'} onClick={() => setFilter('all')}>Semua</Button>
        </div>
        {sortedAndFilteredDebts.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center text-center">
            <p className="text-lg font-medium text-muted-foreground">Tidak Ada Catatan</p>
            <p className="text-sm text-muted-foreground">Semua catatan hutang piutang akan muncul di sini.</p>
          </div>
        ) : (
            sortedAndFilteredDebts.map((debt) => (
                <DebtCard 
                    key={debt.id} 
                    debt={debt} 
                    onStatusChange={handleStatusChange} 
                    onDelete={deleteDebt}
                />
            ))
        )}
      </div>

      <Fab onClick={() => setSheetOpen(true)} aria-label="Tambah Hutang"/>
      <DebtSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </>
  );
}
