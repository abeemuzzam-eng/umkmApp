'use client';

import { usePathname } from 'next/navigation';
import {
  Home,
  ArrowRightLeft,
  Package,
  BookUser,
  FileText,
  Settings,
} from 'lucide-react';

const pageTitles: { [key: string]: { title: string; icon: React.ElementType } } = {
  '/': { title: 'Beranda', icon: Home },
  '/transaksi': { title: 'Transaksi', icon: ArrowRightLeft },
  '/produk': { title: 'Katalog Produk', icon: Package },
  '/hutang': { title: 'Catatan Hutang', icon: BookUser },
  '/laporan': { title: 'Laporan', icon: FileText },
  '/pengaturan': { title: 'Pengaturan', icon: Settings },
};

export default function PageHeader() {
  const pathname = usePathname();
  const pageInfo = pageTitles[pathname] || { title: 'KasirKu Lite', icon: Home };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center px-4">
        <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary p-2 text-primary-foreground">
                <pageInfo.icon className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              {pageInfo.title}
            </h1>
        </div>
      </div>
    </header>
  );
}
