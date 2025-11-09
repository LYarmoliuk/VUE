<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'outline'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  fullWidth?: boolean
  loading?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  disabled: false,
  type: 'button',
  fullWidth: false,
  loading: false,
  size: 'md'
})

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'btn',
      `btn-${variant}`,
      sizeClasses[size],
      {
        'w-full': fullWidth,
        'opacity-60 cursor-not-allowed': disabled,
        'cursor-wait': loading
      }
    ]"
  >
    <!-- Loading Spinner -->
    <span v-if="loading" class="spinner-small"></span>
    
    <!-- Slot Content -->
    <slot></slot>
  </button>
</template>

<style scoped lang="scss">
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
  outline: none;
  white-space: nowrap;

  &:not(:disabled):not(.cursor-wait):hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }

  &:not(:disabled):not(.cursor-wait):active {
    transform: translateY(0);
  }
}

// Variants
.btn-primary {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;

  &:hover:not(:disabled) {
    background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
  }
}

.btn-secondary {
  background-color: #6b7280;
  color: white;

  &:hover:not(:disabled) {
    background-color: #4b5563;
  }
}

.btn-danger {
  background-color: #ef4444;
  color: white;

  &:hover:not(:disabled) {
    background-color: #dc2626;
  }
}

.btn-success {
  background-color: #10b981;
  color: white;

  &:hover:not(:disabled) {
    background-color: #059669;
  }
}

.btn-warning {
  background-color: #f59e0b;
  color: white;

  &:hover:not(:disabled) {
    background-color: #d97706;
  }
}

.btn-outline {
  background-color: transparent;
  border: 2px solid #8b5cf6;
  color: #8b5cf6;

  &:hover:not(:disabled) {
    background-color: #8b5cf6;
    color: white;
  }
}

// Loading Spinner
.spinner-small {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>