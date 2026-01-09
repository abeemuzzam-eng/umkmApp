'use client';

import React from 'react';
import BottomNav from './bottom-nav';
import PageHeader from './page-header';

interface AppShellProps {
  children: React.ReactNode;
  onSetPin: (pin: string | null) => void;
  onLogout: () => void;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex h-full w-full flex-col">
      <PageHeader />
      <main className="flex-1 overflow-y-auto p-4 pb-24">{children}</main>
      <BottomNav />
    </div>
  );
}
