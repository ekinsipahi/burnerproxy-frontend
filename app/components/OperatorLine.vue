<script setup lang="ts">
/**
 * Who runs the service, at the foot of the signed-in panels only (owner
 * decision). The public pages and the legal pages say "the company named in
 * your account dashboard" and mean this line.
 */
const { data: operator } = useOperator()
</script>

<template>
  <p v-if="operator" class="px-4 pt-1 text-[11px] leading-relaxed text-muted">
    Operated by {{ operator.name }} · {{ operator.registry }} · {{ operator.address }}
  </p>
</template>
