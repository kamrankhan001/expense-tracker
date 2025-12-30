<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useTransactionForm } from '../composables/useTransactionForm';
import { useTransactions } from '../composables/useTransactions';
import { useCategories } from '../composables/useCategories';
import { useToast } from "vue-toastification";

const toast = useToast();

const router = useRouter();
const { categoryNames } = useCategories();
const { addTransaction: saveTransactionApi, loading } = useTransactions();

const { 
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
} = useTransactionForm();

const goBack = () => {
  router.push('/');
};

const saveTransaction = async () => {
  validateTitle();
  validateAmount();

  if (!isFormValid.value) return;

  const transactionData = getTransactionData();
  const success = await saveTransactionApi(transactionData);
  
  if (success) {
    toast.success('Transaction added successfully');
    router.push('/');
  }
};
</script>

<template>
  <div class="min-h-screen bg-[#FDFDFD] dark:bg-[#0B0C15] transition-colors duration-300 font-sans pb-20">
    <div class="max-w-4xl mx-auto px-6 py-10 space-y-8">
      
      <!-- Header -->
      <header class="flex items-center gap-4">
        <button @click="goBack" class="w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer hover:shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 class="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Add Transaction</h1>
          <p class="text-slate-500 dark:text-slate-400 text-sm md:text-base">Track your financial activity.</p>
        </div>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        <!-- Left Column: Amount & Type -->
        <div class="md:col-span-7 space-y-6">
          
          <!-- Amount Input Card -->
          <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 text-center relative overflow-hidden group hover:shadow-sm transition-all">
            <div class="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/15 transition-all"></div>
             
             <label class="block text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wide mb-4">Amount</label>
             <div class="relative max-w-xs mx-auto">
               <span class="absolute left-0 top-1/2 -translate-y-1/2 text-4xl text-slate-300 dark:text-slate-600 font-light">PKR</span>
               <input 
                 v-model="amount" 
                 @input="validateAmount"
                 @blur="validateAmount"
                 type="number" 
                 placeholder="0.00" 
                 class="w-full bg-transparent text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white text-center outline-none placeholder-slate-200 dark:placeholder-slate-700"
               />
             </div>
             <p v-if="errors.amount && touched.amount" class="text-red-500 text-sm font-medium mt-2">{{ errors.amount }}</p>
          </div>

          <!-- Type Selection -->
          <div class="grid grid-cols-2 gap-4">
             <button 
                @click="type = 'expense'"
                :class="type === 'expense' ? 'bg-red-400 hover:bg-red-500 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800'"
                class="py-3 rounded-2xl font-bold text-base transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer hover:shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                Expense
              </button>
              <button 
                @click="type = 'income'"
                :class="type === 'income' ? 'bg-green-400 hover:bg-green-500 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-green-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800'"
                class="py-3 rounded-2xl font-bold text-base transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer hover:shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                Income
              </button>
          </div>

        </div>

        <!-- Right Column: Details -->
        <div class="md:col-span-5 space-y-6">
          
          <div class="bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-slate-100 dark:border-slate-800 space-y-6 hover:shadow-sm transition-all">
            
            <!-- Category Dropdown -->
            <div class="space-y-3">
              <label class="block text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wide">Category</label>
              <div class="relative">
                 <select v-model="category" class="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-900 dark:text-white font-medium appearance-none cursor-pointer transition-all">
                   <option disabled value="">Select Category</option>
                   <option v-for="cat in categoryNames" :key="cat" :value="cat">{{ cat }}</option>
                 </select>
                 <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                 </div>
              </div>
            </div>

            <!-- Title Input -->
            <div class="space-y-3">
              <label class="block text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wide">Title / Description</label>
              <input 
                v-model="title" 
                @input="validateTitle"
                @blur="validateTitle"
                :class="{'!border-red-500 focus:!border-red-500 focus:!ring-red-500/20': errors.title && touched.title}"
                class="w-full px-5 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-transparent focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all dark:text-white font-medium placeholder-slate-400 border-2"
                placeholder="e.g. Dinner with friends"
              />
              <p v-if="errors.title && touched.title" class="text-red-500 text-sm font-medium ml-1">{{ errors.title }}</p>
            </div>

            <!-- Date Picker -->
            <div class="space-y-3">
               <label class="block text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wide">Date</label>
               <input 
                 v-model="date"
                 type="date"
                 class="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border-none outline-none text-slate-900 dark:text-white font-medium cursor-pointer"
               />
            </div>

             <!-- Save Button -->
              <button 
                @click="saveTransaction"
                :disabled="!isFormValid || loading"
                :class="!isFormValid || loading ? 'opacity-50 cursor-not-allowed grayscale' : 'shadow-indigo-500/30 active:scale-[0.98]'"
                class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span v-if="loading" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span v-else>Save Transaction</span>
              </button>

          </div>
        </div>

      </div>

    </div>
  </div>
</template>
