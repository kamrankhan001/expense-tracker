<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useTransactions } from '../composables/useTransactions';
import { useCategories } from '../composables/useCategories';
import TransactionItem from '../components/TransactionItem.vue';
import ConfirmationDialog from '../components/ConfirmationDialog.vue';

const router = useRouter();
const { transactions, fetchTransactions, deleteTransaction } = useTransactions();
const { categoryNames } = useCategories();

const searchQuery = ref('');
const startDate = ref('');
const endDate = ref('');
const selectedCategory = ref('');

// Dialog State
const showDeleteDialog = ref(false);
const transactionToDelete = ref<number | null>(null);

const confirmDelete = async () => {
    if (transactionToDelete.value) {
        await deleteTransaction(transactionToDelete.value);
        showDeleteDialog.value = false;
        transactionToDelete.value = null;
    }
};

const handleDeleteClick = (id: number) => {
    transactionToDelete.value = id;
    showDeleteDialog.value = true;
};

// Fetch on mount
onMounted(fetchTransactions);

const filteredTransactions = computed(() => {
    return transactions.value.filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(searchQuery.value.toLowerCase());
        const matchesCategory = selectedCategory.value ? t.category === selectedCategory.value : true;
        
        let matchesDate = true;
        if (startDate.value && endDate.value) {
            matchesDate = t.date >= startDate.value && t.date <= endDate.value;
        } else if (startDate.value) {
            matchesDate = t.date >= startDate.value;
        } else if (endDate.value) {
            matchesDate = t.date <= endDate.value;
        }

        return matchesSearch && matchesCategory && matchesDate;
    });
});

// Pagination / Infinite Scroll
const visibleLimit = ref(20);
const loadTrigger = ref<HTMLElement | null>(null);

const visibleTransactions = computed(() => {
    return filteredTransactions.value.slice(0, visibleLimit.value);
});

const resetFilters = () => {
    searchQuery.value = '';
    startDate.value = '';
    endDate.value = '';
    selectedCategory.value = '';
    visibleLimit.value = 20;
};

// Watchers to reset pagination when filters change
watch([searchQuery, startDate, endDate, selectedCategory], () => {
    visibleLimit.value = 20;
});

onMounted(() => {
    // Setup Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        if (entries && entries[0] && entries[0].isIntersecting) {
            visibleLimit.value += 20;
        }
    }, { threshold: 0.5 });
    
    // Wait for DOM
    setTimeout(() => {
         if (loadTrigger.value) observer.observe(loadTrigger.value);
    }, 100);
});

const goBack = () => {
  router.push('/');
};
</script>

<template>
  <div class="min-h-screen bg-[#FDFDFD] dark:bg-[#0B0C15] transition-colors duration-300 font-sans pb-20">
    <div class="max-w-4xl mx-auto px-6 py-10 space-y-8">
      
      <!-- Header -->
      <header class="flex items-center gap-4">
        <button @click="goBack" class="w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all hover:shadow-sm cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 class="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">All Transactions</h1>
          <p class="text-slate-500 dark:text-slate-400 text-sm md:text-base">History of your income and expenses.</p>
        </div>
      </header>

      <!-- Search/Filter -->
      <div class="space-y-4">
        <!-- Search Bar -->
        <div class="relative">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search transactions..." 
            class="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 placeholder-slate-400 outline-none transition-all hover:shadow-sm" 
           />
          <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <!-- Filters Row -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <!-- Category Filter -->
            <div class="relative">
                 <select v-model="selectedCategory" class="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none cursor-pointer hover:shadow-sm">
                    <option value="">All Categories</option>
                    <option v-for="cat in categoryNames" :key="cat" :value="cat">{{ cat }}</option>
                 </select>
                 <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                 </div>
            </div>

            <!-- Start Date -->
             <input 
                v-model="startDate"
                type="date"
                placeholder="Start Date"
                class="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none cursor-pointer hover:shadow-sm"
             />

             <!-- End Date -->
             <input 
                v-model="endDate"
                type="date"
                placeholder="End Date"
                class="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none cursor-pointer hover:shadow-sm"
             />

             <!-- Reset Button -->
             <button @click="resetFilters" class="w-full px-4 py-3.5 rounded-2xl bg-indigo-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-semibold hover:bg-indigo-200 dark:hover:bg-slate-700 transition-all hover:shadow-sm">
                 Reset Filters
             </button>
        </div>
      </div>

      <!-- Transactions List -->
      <div class="space-y-4">
        
        <!-- Date Group Header Example -->
        <h3 class="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-2">
            {{ filteredTransactions.length > 0 ? 'Recent Activity' : 'No transactions found' }}
            <span class="text-xs font-normal lowercase ml-1" v-if="filteredTransactions.length > 0">
                (Showing {{ visibleTransactions.length }} of {{ filteredTransactions.length }})
            </span>
        </h3>
        
        <div class="flex flex-col gap-3">
          <TransactionItem 
             v-for="t in visibleTransactions" 
             :key="t.id" 
             :transaction="t" 
             @delete="handleDeleteClick"
           />
        </div>
        
        <!-- Infinite Scroll Trigger -->
        <div ref="loadTrigger" class="h-10 flex items-center justify-center p-4">
            <span v-if="visibleTransactions.length < filteredTransactions.length" class="text-slate-400 text-sm animate-pulse">Loading more...</span>
            <span v-else-if="filteredTransactions.length > 0" class="text-slate-400 text-sm">No more transactions</span>
        </div>
      </div>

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
  </div>
</template>
