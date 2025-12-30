<script setup lang="ts">

import type { Transaction } from '../types';
import { formatCurrency, formatDate } from '../utils/formatting';

defineProps<{
  transaction: Transaction;
}>();
</script>

<template>
  <div class="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-100 dark:hover:border-slate-700 transition-all hover:shadow-sm group cursor-default">
    <div class="flex items-center gap-5">
      <div class="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-white dark:group-hover:bg-slate-700 transition-all">
        {{ transaction.icon }}
      </div>
      <div>
        <p class="font-bold text-slate-900 dark:text-white text-lg">{{ transaction.title }}</p>
        <div class="flex items-center gap-2 mt-1">
           <span class="text-xs px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium">{{ transaction.category || 'General' }}</span>
           <p class="text-sm text-slate-500 dark:text-slate-400 font-medium">{{ formatDate(transaction.date) }}</p>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-4">
        <span 
          :class="transaction.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'" 
          class="font-bold text-lg tracking-tight"
        >
          {{ transaction.type === 'income' ? '+' : '' }}{{ formatCurrency(transaction.amount) }}
        </span>
        
        <button 
           @click.stop="$emit('delete', transaction.id)"
           class="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
           title="Delete Transaction"
        >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
        </button>
    </div>
  </div>
</template>
