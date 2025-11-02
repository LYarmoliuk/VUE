<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'danger' | 'success'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  disabled: false,
  type: 'button',
  fullWidth: false
})

const variantClasses = {
  primary: 'bg-purple-600 text-white hover:bg-purple-700',
  secondary: 'bg-gray-300 text-gray-700 hover:bg-gray-400',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  success: 'bg-green-500 text-white hover:bg-green-600'
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="[
      'px-4 py-2 rounded-lg font-semibold transition-all',
      variantClasses[variant],
      {
        'opacity-60 cursor-not-allowed': disabled,
        'active:scale-95': !disabled,
        'w-full': fullWidth
      }
    ]"
  >
    <slot></slot>
  </button>
</template>

<style scoped>
button {
  transition: all 0.2s ease;
}
</style>