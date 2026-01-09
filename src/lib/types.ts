export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description?: string;
  date: string; // ISO string
}

export interface Product {
  id:string;
  name: string;
  price: number;
  photoUrl?: string;
  description?: string;
}

export interface Debt {
  id: string;
  customerName: string;
  amount: number;
  description?: string;
  dueDate?: string; // ISO string
  isPaid: boolean;
  date: string; // ISO string
}
