'use client';
import { useState, useEffect, useCallback } from 'react';
import PinScreen from '@/components/auth/pin-screen';
import AppShell from '@/components/layout/app-shell';
import { DataProvider } from '@/contexts/data-context';
import { useLocalStorage } from '@/hooks/use-local-storage';

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [pin, setPin] = useLocalStorage<string | null>('kasirku-pin', null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (pin === null) {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, [pin]);

  const handlePinSuccess = useCallback(() => {
    setIsAuthenticated(true);
  }, []);
  
  const handleSetPin = useCallback((newPin: string | null) => {
    setPin(newPin);
    if(newPin === null) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, [setPin]);

  const handleLogout = useCallback(() => {
    if (pin) {
      setIsAuthenticated(false);
    }
  }, [pin]);

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <svg className="animate-spin h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <PinScreen onPinSuccess={handlePinSuccess} pinToMatch={pin!} />;
  }

  return (
    <DataProvider>
      <AppShell onSetPin={handleSetPin} onLogout={handleLogout}>
        {children}
      </AppShell>
    </DataProvider>
  );
}
