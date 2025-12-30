<script setup lang="ts">
defineProps<{
  show: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  type?: 'danger' | 'warning' | 'info';
}>();

const emit = defineEmits(['confirm', 'cancel']);
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div 
         class="bg-white dark:bg-slate-900 rounded-2xl shadow-xl max-w-sm w-full p-6 border border-slate-100 dark:border-slate-800 transform transition-all scale-100"
         @click.stop
      >
        <div class="mb-5">
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">{{ title }}</h3>
            <p class="text-slate-500 dark:text-slate-400 leading-relaxed">{{ message }}</p>
        </div>
        
        <div class="flex items-center gap-3 justify-end">
            <button 
                @click="emit('cancel')"
                class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
                {{ cancelLabel || 'Cancel' }}
            </button>
            <button 
                @click="emit('confirm')"
                :class="type === 'danger' ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'"
                class="px-5 py-2.5 rounded-xl font-bold shadow-sm transition"
            >
                {{ confirmLabel || 'Confirm' }}
            </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
