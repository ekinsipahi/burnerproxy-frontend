<script setup lang="ts">
/** One labelled field of a sign-in form. `aside` stands at the end of the label line; type, autocomplete and the rest go to the input. */
defineOptions({ inheritAttrs: false })
defineProps<{ id: string; label: string }>()
const value = defineModel<string>({ required: true })
</script>

<template>
  <div>
    <div class="flex items-baseline justify-between gap-3">
      <label :for="id" class="text-[15px] font-medium text-soft">{{ label }}</label>
      <slot name="aside" />
    </div>
    <input
      :id="id" v-model="value" v-bind="$attrs"
      class="mt-1.5 min-h-[48px] w-full rounded-lg border-2 border-line bg-bg px-3.5 text-base text-fg outline-none transition focus:border-brand"
    >
  </div>
</template>
