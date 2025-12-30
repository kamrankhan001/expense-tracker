export interface Transaction {
  id: number;
  title: string;
  date: string;
  amount: number;
  type: 'income' | 'expense';
  category?: string;
  icon: string;
}

export interface Category {
  id: number;
  name: string;
}
