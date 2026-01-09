'use client';

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Share2, Edit, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
}

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  const shareToWhatsApp = () => {
    const message = `Halo, saya tertarik dengan produk ini:\n\n*${product.name}*\nHarga: ${formatCurrency(product.price)}\n\n${product.description || ''}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Card className="flex flex-col">
      <CardHeader className='p-0'>
        <div className="relative aspect-square w-full">
          <Image
            src={product.photoUrl || 'https://picsum.photos/seed/placeholder/400/400'}
            alt={product.name}
            fill
            className="rounded-t-lg object-cover"
            data-ai-hint="product image"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="text-lg font-bold">{product.name}</CardTitle>
        <p className="text-xl font-extrabold text-primary mt-1">
          {formatCurrency(product.price)}
        </p>
        {product.description && (
            <p className="text-sm text-muted-foreground mt-2">{product.description}</p>
        )}
      </CardContent>
      <CardFooter className="grid grid-cols-3 gap-2 p-2 pt-0">
        <Button variant="outline" size="sm" onClick={() => onEdit(product)} aria-label={`Edit ${product.name}`}>
          <Edit className="h-4 w-4" />
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="sm" aria-label={`Hapus ${product.name}`}>
                <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Anda yakin?</AlertDialogTitle>
              <AlertDialogDescription>
                Tindakan ini tidak dapat dibatalkan. Ini akan menghapus produk secara permanen.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Batal</AlertDialogCancel>
              <AlertDialogAction onClick={() => onDelete(product.id)}>Hapus</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button onClick={shareToWhatsApp} size="sm" className="bg-green-500 hover:bg-green-600 text-white col-span-1" aria-label={`Bagikan ${product.name} ke WhatsApp`}>
          <Share2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
