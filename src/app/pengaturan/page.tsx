'use client';

import { useState } from 'react';
import PinScreen from '@/components/auth/pin-screen';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/use-local-storage';

export default function PengaturanPage() {
  const [pin, setPin] = useLocalStorage<string | null>('kasirku-pin', null);
  const [isSettingPin, setIsSettingPin] = useState(false);
  const { toast } = useToast();

  const handleSetPin = (newPin: string) => {
    setPin(newPin);
    setIsSettingPin(false);
    toast({ title: 'Sukses', description: 'PIN keamanan berhasil diatur.' });
  };

  const handleRemovePin = () => {
    setPin(null);
    toast({ title: 'Sukses', description: 'PIN keamanan telah dihapus.' });
  }

  if (isSettingPin) {
    return (
        <div className="fixed inset-0 z-50 bg-background">
            <PinScreen
                isSettingPin={true}
                onPinSet={handleSetPin}
                onPinSuccess={() => {}}
                pinToMatch=""
            />
            <Button variant="ghost" className="absolute top-4 left-4" onClick={() => setIsSettingPin(false)}>Batal</Button>
        </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Keamanan</CardTitle>
          <CardDescription>
            Atur PIN untuk mengamankan data di aplikasi Anda.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {pin ? (
            <div className="flex flex-col space-y-2">
              <p className="text-sm text-green-600 font-medium">PIN Keamanan Aktif</p>
              <Button variant="destructive" onClick={handleRemovePin}>
                Hapus PIN
              </Button>
            </div>
          ) : (
            <div className="flex flex-col space-y-2">
                 <p className="text-sm text-muted-foreground font-medium">PIN Keamanan Tidak Aktif</p>
                <Button onClick={() => setIsSettingPin(true)}>
                    Buat PIN Baru
                </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
