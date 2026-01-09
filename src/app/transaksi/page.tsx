'use client';

import { useState, useMemo } from 'react';
import { useData } from '@/contexts/data-context';
import { TransactionSheet } from '@/components/transaksi/transaction-sheet';
import { Fab } from '@/components/shared/fab';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Transaction, TransactionType } from '@/lib/types';
import { Button } from '@/components/ui/button';

function TransactionList() {
  const { transactions } = useData();
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const filteredTransactions = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    if (filter === 'all') {
      return sorted;
    }
    return sorted.filter((tx) => tx.type === filter);
  }, [transactions, filter]);

  if (transactions.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center text-center">
        <p className="text-lg font-medium text-muted-foreground">Belum Ada Transaksi</p>
        <p className="text-sm text-muted-foreground">Mulai catat pemasukan dan pengeluaran Anda.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
       <div className="flex space-x-2">
            <Button size="sm" variant={filter === 'all' ? 'default' : 'outline'} onClick={() => setFilter('all')}>Semua</Button>
            <Button size="sm" variant={filter === 'income' ? 'default' : 'outline'} onClick={() => setFilter('income')}>Pemasukan</Button>
            <Button size="sm" variant={filter === 'expense' ? 'default' : 'outline'} onClick={() => setFilter('expense')}>Pengeluaran</Button>
        </div>
      {filteredTransactions.map((tx) => (
         <Card key={tx.id} className="overflow-hidden">
         <CardContent className="flex items-center space-x-4 p-4">
           <div
             className={`rounded-full p-3 ${
               tx.type === 'income'
                 ? 'bg-green-100 text-green-600'
                 : 'bg-red-100 text-red-600'
             }`}
           >
             {tx.type === 'income' ? (
               <ArrowUpRight className="h-6 w-6" />
             ) : (
               <ArrowDownLeft className="h-6 w-6" />
             )}
           </div>
           <div className="flex-1">
             <p className="font-bold text-lg">
               {formatCurrency(tx.amount)}
             </p>
             <p className="text-sm text-muted-foreground truncate">
               {tx.description || (tx.type === 'income' ? 'Pemasukan' : 'Pengeluaran')}
             </p>
           </div>
           <div className="text-right">
             <p className="text-sm font-medium text-muted-foreground">
               {new Date(tx.date).toLocaleDateString('id-ID', {
                 day: 'numeric',
                 month: 'short',
                 year: 'numeric'
               })}
             </p>
           </div>
         </CardContent>
       </Card>
      ))}
    </div>
  );
}


export default function TransaksiPage() {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <>
      <TransactionList />
      <Fab onClick={() => setSheetOpen(true)} aria-label="Tambah Transaksi"/>
      <TransactionSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </>
  );
}
