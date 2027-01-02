<script setup lang="ts">
/** One labelled field of a sign-in form. `aside` stands at the end of the label line; type, autocomplete and the rest go to the input. */
defineOptions({ inheritAttrs: false })
defineProps<{ id: string; label: string }>()
const value = defineModel<string>({ required: true })
</script>

<template>
  <div>
    <div class="flex items-baseline justify-between gap-3">
      <label :for="id" class="font-semibold">{{ label }}</label>
      <slot name="aside" />
    </div>
    <input
      :id="id" v-model="value" v-bind="$attrs"
      class="mt-1.5 min-h-[50px] w-full rounded-[11px] border-2 border-fg bg-surface px-3.5 font-mono text-[17px] text-fg outline-none transition focus:border-brand focus:shadow-[0_0_0_3px_rgba(255,100,18,0.25)]"
    >
  </div>
</template>
