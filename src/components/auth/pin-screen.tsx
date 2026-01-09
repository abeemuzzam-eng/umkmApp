'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Delete, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PinScreenProps {
  onPinSuccess: () => void;
  pinToMatch: string;
  isSettingPin?: boolean;
  onPinSet?: (pin: string) => void;
}

export default function PinScreen({ onPinSuccess, pinToMatch, isSettingPin = false, onPinSet }: PinScreenProps) {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);
  const [error, setError] = useState(false);
  const { toast } = useToast();

  const title = isSettingPin ? (isConfirming ? "Konfirmasi PIN Baru" : "Buat PIN Baru") : "Masukkan PIN Anda";
  const pinLength = 4;

  useEffect(() => {
    if (pin.length === pinLength) {
      if (isSettingPin) {
        if (!isConfirming) {
          setIsConfirming(true);
        } else {
          if (pin === confirmPin) {
            onPinSet?.(pin);
          } else {
            toast({ variant: 'destructive', title: 'Error', description: 'PIN tidak cocok. Silakan coba lagi.' });
            setPin('');
            setConfirmPin('');
            setIsConfirming(false);
            setError(true);
            setTimeout(() => setError(false), 500);
          }
        }
      } else {
        if (pin === pinToMatch) {
          onPinSuccess();
        } else {
          setError(true);
          setTimeout(() => {
            setPin('');
            setError(false);
          }, 500);
        }
      }
    }
  }, [pin, confirmPin, isConfirming, pinLength, isSettingPin, onPinSet, pinToMatch, onPinSuccess, toast]);

  const handleNumberClick = (num: string) => {
    if (isConfirming && isSettingPin) {
      if (confirmPin.length < pinLength) setConfirmPin(confirmPin + num);
    } else {
      if (pin.length < pinLength) setPin(pin + num);
    }
  };

  const handleDeleteClick = () => {
    if (isConfirming && isSettingPin) {
      setConfirmPin(confirmPin.slice(0, -1));
    } else {
      setPin(pin.slice(0, -1));
    }
  };

  const currentPin = isConfirming && isSettingPin ? confirmPin : pin;

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-xs text-center">
        <Lock className="mx-auto h-12 w-12 text-primary" />
        <h1 className="mt-4 text-2xl font-bold">{title}</h1>
        <p className="text-muted-foreground">PIN terdiri dari {pinLength} angka.</p>

        <div className={cn('my-8 flex justify-center gap-4 transition-transform duration-300', error && 'animate-shake')}>
          {Array.from({ length: pinLength }).map((_, i) => (
            <div
              key={i}
              className={cn(
                'h-4 w-4 rounded-full border-2 border-primary',
                i < currentPin.length && 'bg-primary'
              )}
            ></div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <Button
              key={num}
              variant="outline"
              className="h-20 text-3xl font-bold"
              onClick={() => handleNumberClick(num.toString())}
            >
              {num}
            </Button>
          ))}
          <div />
          <Button
            variant="outline"
            className="h-20 text-3xl font-bold"
            onClick={() => handleNumberClick('0')}
          >
            0
          </Button>
          <Button
            variant="ghost"
            className="h-20"
            onClick={handleDeleteClick}
          >
            <Delete className="h-10 w-10" />
          </Button>
        </div>
      </div>
    </div>
  );
}

// Add this to globals.css if it's not there:
/*
@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}
.animate-shake {
  animation: shake 0.82s cubic-bezier(.36,.07,.19,.97) both;
}
*/
