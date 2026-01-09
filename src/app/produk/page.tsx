'use client';

import { useState } from 'react';
import { useData } from '@/contexts/data-context';
import { ProductCard } from '@/components/produk/product-card';
import { ProductSheet } from '@/components/produk/product-sheet';
import { Fab } from '@/components/shared/fab';
import { Product } from '@/lib/types';

export default function ProdukPage() {
  const { products, deleteProduct } = useData();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);

  const handleAddProduct = () => {
    setSelectedProduct(undefined);
    setSheetOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setSheetOpen(true);
  };

  const handleDeleteProduct = (productId: string) => {
    deleteProduct(productId);
  }

  return (
    <>
      {products.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center text-center">
            <p className="text-lg font-medium text-muted-foreground">Belum Ada Produk</p>
            <p className="text-sm text-muted-foreground">Tambahkan produk pertama Anda untuk memulai.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard 
                key={product.id} 
                product={product} 
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
            />
          ))}
        </div>
      )}

      <Fab onClick={handleAddProduct} aria-label="Tambah Produk" />
      <ProductSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        product={selectedProduct}
      />
    </>
  );
}
