import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { AppProviders } from '@/components/providers/app-providers';

export const metadata: Metadata = {
  title: 'KasirKu Lite',
  description:
    'Aplikasi UMKM Super Sederhana untuk pencatatan keuangan dan produk.',
  manifest: '/manifest.json',
  themeColor: '#FFB74D',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'KasirKu Lite',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased', 'bg-background')}>
        <div className="relative flex min-h-screen w-full flex-col">
          <AppProviders>{children}</AppProviders>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
