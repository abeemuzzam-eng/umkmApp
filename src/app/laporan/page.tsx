'use client';

import { useData } from '@/contexts/data-context';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Download } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DateRange } from 'react-day-picker';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { formatCurrency } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from '@/components/ui/table';

export default function LaporanPage() {
  const { transactions } = useData();
  const { toast } = useToast();
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    to: new Date(),
  });

  const reportData = useMemo(() => {
    if (!dateRange?.from || !dateRange?.to) {
      return { income: 0, expense: 0, profit: 0, list: [] };
    }

    const filtered = transactions.filter(tx => {
      const txDate = new Date(tx.date);
      return txDate >= dateRange.from! && txDate <= dateRange.to!;
    }).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    const income = filtered.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
    const expense = filtered.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);

    return {
      income,
      expense,
      profit: income - expense,
      list: filtered,
    };
  }, [transactions, dateRange]);

  const handleExport = (format: 'PDF' | 'CSV') => {
    toast({
      title: 'Fitur Ekspor',
      description: `Laporan akan diekspor sebagai ${format}. (Fitur ini adalah placeholder).`,
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Pilih Periode Laporan</CardTitle>
        </CardHeader>
        <CardContent>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className="w-full justify-start text-left font-normal"
              >
                <FileText className="mr-2 h-4 w-4" />
                {dateRange?.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, 'dd LLL y', { locale: id })} -{' '}
                      {format(dateRange.to, 'dd LLL y', { locale: id })}
                    </>
                  ) : (
                    format(dateRange.from, 'dd LLL y', { locale: id })
                  )
                ) : (
                  <span>Pilih tanggal</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={dateRange?.from}
                selected={dateRange}
                onSelect={setDateRange}
                numberOfMonths={1}
                locale={id}
              />
            </PopoverContent>
          </Popover>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Ringkasan Laporan</CardTitle>
          <CardDescription>
            {dateRange?.from && dateRange?.to && `Periode ${format(dateRange.from, "dd MMM yyyy", {locale:id})} - ${format(dateRange.to, "dd MMM yyyy", {locale:id})}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Tanggal</TableHead>
                        <TableHead>Keterangan</TableHead>
                        <TableHead className="text-right">Pemasukan</TableHead>
                        <TableHead className="text-right">Pengeluaran</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {reportData.list.map(tx => (
                        <TableRow key={tx.id}>
                            <TableCell>{format(new Date(tx.date), 'dd/MM/yy')}</TableCell>
                            <TableCell>{tx.description || (tx.type === 'income' ? 'Pemasukan' : 'Pengeluaran')}</TableCell>
                            <TableCell className="text-right text-green-600">{tx.type === 'income' ? formatCurrency(tx.amount) : '-'}</TableCell>
                            <TableCell className="text-right text-red-600">{tx.type === 'expense' ? formatCurrency(tx.amount) : '-'}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
                <TableFooter>
                    <TableRow className="font-bold">
                        <TableCell colSpan={2}>Total</TableCell>
                        <TableCell className="text-right text-green-600">{formatCurrency(reportData.income)}</TableCell>
                        <TableCell className="text-right text-red-600">{formatCurrency(reportData.expense)}</TableCell>
                    </TableRow>
                     <TableRow className="font-bold text-lg">
                        <TableCell colSpan={2}>Keuntungan</TableCell>
                        <TableCell colSpan={2} className={`text-right ${reportData.profit >= 0 ? 'text-blue-600' : 'text-red-600'}`}>{formatCurrency(reportData.profit)}</TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Button onClick={() => handleExport('PDF')}>
          <Download className="mr-2 h-5 w-5" />
          Ekspor ke PDF
        </Button>
        <Button onClick={() => handleExport('CSV')} variant="secondary">
          <Download className="mr-2 h-5 w-5" />
          Ekspor ke CSV
        </Button>
      </div>
    </div>
  );
}
