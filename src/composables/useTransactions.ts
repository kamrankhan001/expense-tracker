import { ref, computed } from 'vue';
import type { Transaction } from '../types';

export function useTransactions() {
  const transactions = ref<Transaction[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchTransactions = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await fetch('http://localhost:3000/expenses');
      if (response.ok) {
        const data = await response.json();
        // Sort by date descending (latest first)
        transactions.value = data.sort((a: Transaction, b: Transaction) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
      } else {
        error.value = 'Failed to fetch transactions';
      }
    } catch (e) {
      error.value = 'Network error fetching transactions';
      console.error(e);
    } finally {
      loading.value = false;
    }
  };

  const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await fetch('http://localhost:3000/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction),
      });

      if (response.ok) {
        await fetchTransactions(); // Reload list
        return true;
      } else {
        error.value = 'Failed to save transaction';
        return false;
      }
    } catch (e) {
      error.value = 'Network error saving transaction';
      return false;
    } finally {
      loading.value = false;
    }
  };

  const deleteTransaction = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
        const response = await fetch(`http://localhost:3000/expenses/${id}`, {
            method: 'DELETE',
        });
        
        if (response.ok) {
            // Optimistically update local state or re-fetch
            const index = transactions.value.findIndex(t => t.id === id);
            if (index !== -1) {
                transactions.value.splice(index, 1);
            }
            return true;
        } else {
            error.value = 'Failed to delete transaction';
            return false;
        }
    } catch (e) {
        error.value = 'Network error deleting transaction';
        return false;
    } finally {
        loading.value = false;
    }
  };

  return {
    transactions,
    loading,
    error,
    fetchTransactions,
    addTransaction,
    deleteTransaction
  };
}
