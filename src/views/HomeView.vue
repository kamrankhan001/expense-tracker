<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useTransactions } from '../composables/useTransactions';
import { useTheme } from '../composables/useTheme';
import { formatCurrency } from '../utils/formatting';
import TransactionItem from '../components/TransactionItem.vue';
import StatCard from '../components/StatCard.vue';
import ConfirmationDialog from '../components/ConfirmationDialog.vue';
import { useToast } from "vue-toastification";

const toast = useToast();

const { transactions, fetchTransactions, deleteTransaction } = useTransactions();
const { isDark, toggleTheme } = useTheme();

// Dialog State
const showDeleteDialog = ref(false);
const transactionToDelete = ref<number | null>(null);

const confirmDelete = async () => {
    if (transactionToDelete.value) {
        await deleteTransaction(transactionToDelete.value);
        showDeleteDialog.value = false;
        transactionToDelete.value = null;
        toast.success('Transaction deleted successfully');
    }
};

const handleDeleteClick = (id: number) => {
    transactionToDelete.value = id;
    showDeleteDialog.value = true;
};

onMounted(fetchTransactions);

// Month Filter Logic
const selectedMonth = ref(`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`);

const availableMonths = computed(() => {
  const months = [];
  const currentYear = new Date().getFullYear();
  for (let i = 0; i < 12; i++) {
    const d = new Date(currentYear, i, 1);
    const value = `${currentYear}-${String(i + 1).padStart(2, '0')}`;
    const label = d.toLocaleString('default', { month: 'long' });
    months.push({ value, label });
  }
  return months;
});

const filteredTransactions = computed(() => {
    return transactions.value.filter(t => t.date.startsWith(selectedMonth.value));
});

const selectedMonthLabel = computed(() => {
    const month = availableMonths.value.find(m => m.value === selectedMonth.value);
    return month ? month.label : 'Selected Month';
});

// Stats Logic
const balance = computed(() => filteredTransactions.value.reduce((acc, t) => acc + t.amount, 0));
const income = computed(() => filteredTransactions.value
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0));
const expense = computed(() => Math.abs(filteredTransactions.value
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0)));


// Pagination Logic
const visibleLimit = ref(10);
const loadTrigger = ref<HTMLElement | null>(null);

const visibleTransactions = computed(() => filteredTransactions.value.slice(0, visibleLimit.value));

watch(selectedMonth, () => { visibleLimit.value = 10; });

onMounted(() => {
    const observer = new IntersectionObserver((entries) => {
        if (entries && entries[0] && entries[0].isIntersecting) {
            visibleLimit.value += 10;
        }
    }, { threshold: 0.5 });
    
    // Wait for DOM
    setTimeout(() => {
         if (loadTrigger.value) observer.observe(loadTrigger.value);
    }, 100);
});
</script>

<template>
  <main class="min-h-screen bg-[#FDFDFD] dark:bg-[#0B0C15] transition-colors duration-300 font-sans pb-20">
    <div class="max-w-4xl mx-auto px-6 py-10">
      
      <!-- Header -->
      <header class="flex items-center justify-between mb-12">
        <div>
          <h1 class="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Dashboard</h1>
          <p class="text-slate-500 dark:text-slate-400 mt-1 text-lg">Welcome back! Here's your financial overview.</p>
        </div>
        <div class="flex items-center gap-3">
          <button @click="toggleTheme" class="w-12 h-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-yellow-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all hover:shadow-sm cursor-pointer">
            <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>
          
          <router-link to="/add-transaction" class="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all hover:shadow-lg active:scale-95 cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Transaction
          </router-link>
        </div>
      </header>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
        
        <!-- Main Balance Card -->
        <div class="md:col-span-12 lg:col-span-8 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 rounded-[2rem] p-8 text-white border border-indigo-500/30 hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
          <div class="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl group-hover:bg-white/15 transition-all duration-700"></div>
          <div class="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>
          
          <div class="relative z-10 h-full flex flex-col justify-between">
            <div>
              <p class="text-indigo-100 font-medium mb-2 text-lg">Total Balance</p>
              <h2 class="text-5xl md:text-6xl font-extrabold tracking-tight">{{ formatCurrency(balance) }}</h2>
            </div>
            
            <div class="mt-8 flex flex-wrap gap-4 items-center">
               <div class="bg-white/20 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-3 flex items-center gap-3">
                 <div class="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
                 <span class="text-base font-medium text-white">{{ selectedMonthLabel }}</span>
               </div>
               
               <!-- Month Filter Selector -->
               <div class="relative group">
                 <select v-model="selectedMonth" class="appearance-none bg-white/10 backdrop-blur-sm border border-white/5 rounded-2xl px-5 py-3 pr-10 text-indigo-100 font-medium outline-none focus:bg-white/20 transition-all cursor-pointer hover:bg-white/20">
                    <option v-for="m in availableMonths" :key="m.value" :value="m.value" class="text-slate-900 dark:text-white bg-white dark:bg-slate-900">
                        {{ m.label }}
                    </option>
                 </select>
                 <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-indigo-200">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <!-- Income/Expense Cards -->
        <div class="md:col-span-12 lg:col-span-4 flex flex-col gap-6">
          <StatCard title="Income" :value="formatCurrency(income)">
            <template #icon>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            </template>
          </StatCard>
          
          <StatCard title="Expenses" :value="formatCurrency(expense)">
             <template #icon>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>
             </template>
          </StatCard>
        </div>
      </div>

      <!-- Recent Transactions -->
      <section class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 hover:shadow-sm transition-all">
        <div class="flex items-center justify-between mb-8">
          <h3 class="text-xl font-bold text-slate-900 dark:text-white">{{ selectedMonthLabel }} Transactions</h3>
          <router-link to="/transactions" class="text-indigo-600 dark:text-indigo-400 font-semibold hover:text-indigo-700 hover:underline transition-all">View All</router-link>
        </div>

        <div class="space-y-3">
          <TransactionItem 
            v-for="t in visibleTransactions" 
            :key="t.id" 
            :transaction="t" 
            @delete="handleDeleteClick"
          />

          <!-- Infinite Scroll Trigger -->
           <div ref="loadTrigger" class="h-8 flex items-center justify-center p-2">
            <span v-if="visibleTransactions.length < filteredTransactions.length" class="text-slate-400 text-xs animate-pulse">Loading more...</span>
          </div>
        </div>
      </section>

      <!-- Confirmation Dialog -->
      <ConfirmationDialog 
        :show="showDeleteDialog"
        title="Delete Transaction"
        message="Are you sure you want to delete this transaction? This action cannot be undone."
        confirm-label="Delete"
        type="danger"
        @cancel="showDeleteDialog = false"
        @confirm="confirmDelete"
      />

    </div>
  </main>
</template>