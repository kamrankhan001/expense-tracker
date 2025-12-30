<script setup lang="ts">
defineProps<{
  title: string;
  value: string; // Already formatted
  type?: 'balance' | 'income' | 'expense';
}>();
</script>

<template>
  <div 
    class="rounded-[2rem] p-6 border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all flex flex-col justify-center relative overflow-hidden"
    :class="[
      type === 'balance' ? 'bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white !border-indigo-500/30' : 'bg-white dark:bg-slate-900'
    ]"
  >
     <!-- Decorative Elements (Simplified/Conditional) -->
     <div v-if="type === 'balance'" class="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
     <div v-if="type !== 'balance'" class="absolute right-0 top-0 p-4 opacity-5">
       <slot name="icon"></slot>
     </div>

    <div class="relative z-10">
      <p class="text-sm font-medium uppercase tracking-wider mb-2" :class="type === 'balance' ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'">
        {{ title }}
      </p>
      <h2 class="text-3xl font-extrabold tracking-tight" :class="type === 'balance' ? 'text-white' : 'text-slate-900 dark:text-white'">
        {{ value }}
      </h2>
    </div>
  </div>
</template>
