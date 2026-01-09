'use client';

import { useData } from '@/contexts/data-context';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowDownLeft,
  ArrowUpRight,
  PlusCircle,
  MinusCircle,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useMemo, useState } from 'react';
import { TransactionSheet } from '@/components/transaksi/transaction-sheet';
import { Transaction } from '@/lib/types';

function FinancialSummaryCard() {
  const { transactions } = useData();

  const summary = useMemo(() => {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const filterByDate = (
      txs: Transaction[],
      startDate: Date,
      endDate: Date
    ) => {
      return txs.filter((tx) => {
        const txDate = new Date(tx.date);
        return txDate >= startDate && txDate <= endDate;
      });
    };

    const todayTxs = filterByDate(
      transactions,
      new Date(new Date().setHours(0, 0, 0, 0)),
      new Date(new Date().setHours(23, 59, 59, 999))
    );
    const weekTxs = filterByDate(
      transactions,
      startOfWeek,
      new Date(startOfWeek.getTime() + 7 * 24 * 60 * 60 * 1000)
    );
    const monthTxs = filterByDate(
      transactions,
      startOfMonth,
      new Date(startOfMonth.getFullYear(), startOfMonth.getMonth() + 1, 0)
    );

    const calculateTotals = (txs: Transaction[]) => {
      const income = txs
        .filter((tx) => tx.type === 'income')
        .reduce((sum, tx) => sum + tx.amount, 0);
      const expense = txs
        .filter((tx) => tx.type === 'expense')
        .reduce((sum, tx) => sum + tx.amount, 0);
      return { income, expense, profit: income - expense };
    };

    return {
      today: calculateTotals(todayTxs),
      week: calculateTotals(weekTxs),
      month: calculateTotals(monthTxs),
    };
  }, [transactions]);

  const [activeTab, setActiveTab] = useState<'today' | 'week' | 'month'>('today');
  const activeData = summary[activeTab];

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Ringkasan Keuangan</CardTitle>
        <div className="flex space-x-2 pt-2">
            <Button size="sm" variant={activeTab === 'today' ? 'default' : 'outline'} onClick={() => setActiveTab('today')}>Hari Ini</Button>
            <Button size="sm" variant={activeTab === 'week' ? 'default' : 'outline'} onClick={() => setActiveTab('week')}>Minggu Ini</Button>
            <Button size="sm" variant={activeTab === 'month' ? 'default' : 'outline'} onClick={() => setActiveTab('month')}>Bulan Ini</Button>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4">
        <div className="grid grid-cols-3 gap-4 text-center">
            <div>
                <p className="text-sm text-muted-foreground">Pemasukan</p>
                <p className="font-bold text-lg text-green-600">{formatCurrency(activeData.income)}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Pengeluaran</p>
                <p className="font-bold text-lg text-red-600">{formatCurrency(activeData.expense)}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Keuntungan</p>
                <p className={`font-bold text-lg ${activeData.profit >= 0 ? 'text-blue-600' : 'text-red-600'}`}>{formatCurrency(activeData.profit)}</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

function QuickActions() {
    const [sheetOpen, setSheetOpen] = useState(false);
    const [transactionType, setTransactionType] = useState<'income' | 'expense'>('income');

    const handleOpenSheet = (type: 'income' | 'expense') => {
        setTransactionType(type);
        setSheetOpen(true);
    }
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <Button
          className="h-24 flex-col text-lg"
          variant="default"
          onClick={() => handleOpenSheet('income')}
        >
          <PlusCircle className="mb-2 h-8 w-8" />
          Pemasukan
        </Button>
        <Button
          className="h-24 flex-col text-lg bg-accent text-accent-foreground hover:bg-accent/90"
          onClick={() => handleOpenSheet('expense')}
        >
          <MinusCircle className="mb-2 h-8 w-8" />
          Pengeluaran
        </Button>
      </div>
      <TransactionSheet open={sheetOpen} onOpenChange={setSheetOpen} type={transactionType} />
    </>
  );
}

function RecentTransactions() {
  const { transactions } = useData();

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }, [transactions]);

  if (recentTransactions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Aktivitas Terkini</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">
            Belum ada transaksi.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Aktivitas Terkini</CardTitle>
        <CardDescription>5 transaksi terakhir Anda.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {recentTransactions.map((tx) => (
            <li key={tx.id} className="flex items-center space-x-4">
              <div
                className={`rounded-full p-2 ${
                  tx.type === 'income'
                    ? 'bg-green-100 text-green-600'
                    : 'bg-red-100 text-red-600'
                }`}
              >
                {tx.type === 'income' ? (
                  <ArrowUpRight className="h-5 w-5" />
                ) : (
                  <ArrowDownLeft className="h-5 w-5" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium">
                  {tx.description ||
                    (tx.type === 'income' ? 'Pemasukan' : 'Pengeluaran')}
                </p>
                <p className="text-sm text-muted-foreground">
                  {new Date(tx.date).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                  })}
                </p>
              </div>
              <p
                className={`font-bold ${
                  tx.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {formatCurrency(tx.amount)}
              </p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-6">
      <FinancialSummaryCard />
      <QuickActions />
      <RecentTransactions />
    </div>
  );
}
