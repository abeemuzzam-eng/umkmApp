'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Transaction, Product, Debt } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface DataContextValue {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  debts: Debt[];
  addDebt: (debt: Omit<Debt, 'id' | 'date' | 'isPaid'>) => void;
  updateDebt: (debt: Debt) => void;
  deleteDebt: (debtId: string) => void;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('kasirku-transactions', []);
  const [products, setProducts] = useLocalStorage<Product[]>('kasirku-products', []);
  const [debts, setDebts] = useLocalStorage<Debt[]>('kasirku-debts', []);
  const { toast } = useToast();

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: new Date().toISOString() + Math.random(),
      date: new Date().toISOString(),
    };
    setTransactions([newTransaction, ...transactions]);
    toast({ title: 'Sukses', description: 'Transaksi berhasil ditambahkan.' });
  };

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = { ...product, id: new Date().toISOString() + Math.random() };
    setProducts([newProduct, ...products]);
    toast({ title: 'Sukses', description: 'Produk berhasil ditambahkan.' });
  };
  
  const updateProduct = (updatedProduct: Product) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    toast({ title: 'Sukses', description: 'Produk berhasil diperbarui.' });
  }

  const deleteProduct = (productId: string) => {
    setProducts(products.filter(p => p.id !== productId));
    toast({ title: 'Sukses', description: 'Produk berhasil dihapus.' });
  }

  const addDebt = (debt: Omit<Debt, 'id' | 'date' | 'isPaid'>) => {
    const newDebt: Debt = {
      ...debt,
      id: new Date().toISOString() + Math.random(),
      date: new Date().toISOString(),
      isPaid: false,
    };
    setDebts([newDebt, ...debts]);
    toast({ title: 'Sukses', description: 'Catatan hutang berhasil ditambahkan.' });
  };

  const updateDebt = (updatedDebt: Debt) => {
    setDebts(debts.map(d => d.id === updatedDebt.id ? updatedDebt : d));
    toast({ title: 'Sukses', description: 'Status hutang berhasil diperbarui.' });
  }
  
  const deleteDebt = (debtId: string) => {
    setDebts(debts.filter(d => d.id !== debtId));
    toast({ title: 'Sukses', description: 'Catatan hutang berhasil dihapus.' });
  }

  const value = {
    transactions,
    addTransaction,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    debts,
    addDebt,
    updateDebt,
    deleteDebt
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
