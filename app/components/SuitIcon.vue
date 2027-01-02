<script setup lang="ts">
/** The suits of this deck: a house for a home line, signal bars for a phone carrier, a rack for a server. */
import type { PoolSlug } from '~/data/site'
import type { Suit } from '~/data/exits'

const SUIT_OF: Record<PoolSlug, Suit> = { residential: 'home', mobile: 'cell', datacenter: 'rack' }
const props = defineProps<{ kind: Suit | PoolSlug }>()
const suit = computed<Suit>(() => SUIT_OF[props.kind as PoolSlug] ?? (props.kind as Suit))
</script>

<template>
  <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path v-if="suit === 'home'" d="M24 2 47 23h-6v23H29V31H19v15H7V23H1Z" />
    <path v-else-if="suit === 'cell'" d="M2 34h9v12H2zM14 25h9v21h-9zM26 14h9v32h-9zM38 2h9v44h-9z" />
    <path v-else fill-rule="evenodd" d="M3 3h42v12H3zM30 7v4h9V7zM3 18h42v12H3zM30 22v4h9v-4zM3 33h42v12H3zM30 37v4h9v-4z" />
  </svg>
</template>
