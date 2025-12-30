import { ref, computed } from 'vue';
import type { Transaction } from '../types';

export function useTransactionForm() {
  const title = ref('');
  const amount = ref<number | null>(null);
  const date = ref(new Date().toISOString().slice(0, 10));
  const type = ref<'income' | 'expense'>('expense');
  const category = ref('');

  const errors = ref({
    title: '',
    amount: ''
  });

  const touched = ref({
    title: false,
    amount: false
  });

  const validateTitle = () => {
    touched.value.title = true;
    if (!title.value.trim()) {
      errors.value.title = 'Title is required';
    } else if (title.value.length < 3) {
      errors.value.title = 'Title must be at least 3 characters';
    } else {
      errors.value.title = '';
    }
  };

  const validateAmount = () => {
    touched.value.amount = true;
    if (amount.value === null || amount.value === undefined) {
      errors.value.amount = 'Amount is required';
    } else if (amount.value <= 0) {
      errors.value.amount = 'Amount must be greater than 0';
    } else {
      errors.value.amount = '';
    }
  };

  const isFormValid = computed(() => {
    return (
      title.value.length >= 3 &&
      amount.value !== null &&
      amount.value > 0 &&
      !errors.value.title &&
      !errors.value.amount
    );
  });

  const getTransactionData = (): Omit<Transaction, 'id'> => {
    return {
      title: title.value,
      amount: type.value === 'expense' ? -Number(amount.value) : Number(amount.value),
      date: date.value,
      type: type.value,
      category: category.value || 'General',
      icon: type.value === 'expense' ? '💸' : '💰'
    };
  };

  return {
    title,
    amount,
    date,
    type,
    category,
    errors,
    touched,
    validateTitle,
    validateAmount,
    isFormValid,
    getTransactionData
  };
}
