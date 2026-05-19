<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false
  }
});
</script>

<template>
  <div class="toast" :class="{ show }" role="status" aria-live="polite">
    <slot />
  </div>
</template>
