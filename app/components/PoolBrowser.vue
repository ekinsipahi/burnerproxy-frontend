<script setup lang="ts">
/**
 * The three pools as a file browser: pick one on the left, read what it is
 * for on the right. Public pages show the "from" price only; the full rate
 * table by top-up size lives in the dashboard (owner's decision).
 */
import { POOLS, usd, type PoolSlug } from '~/data/site'
import { MONEY_PAGES } from '~/data/money'

const localePath = useLocalePath()
const { floor } = usePricing()
const picked = ref<PoolSlug>('residential')
const pool = computed(() => POOLS.find(p => p.slug === picked.value)!)
const page = computed(() => MONEY_PAGES.find(m => m.pool === picked.value))
</script>

<template>
  <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
    <div class="flex flex-col gap-3" role="tablist" aria-label="Pools">
      <button
        v-for="p in POOLS" :key="p.slug" type="button" role="tab" :aria-selected="picked === p.slug" aria-controls="pool-panel"
        class="grid min-h-[84px] w-full grid-cols-[0.9rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border-2 px-4 py-4 text-left font-term transition sm:grid-cols-[1.25rem_minmax(0,1fr)_auto] sm:px-5"
        :class="picked === p.slug ? 'border-brand bg-surface-2' : 'border-line bg-surface hover:border-brand/50'"
        @click="picked = p.slug"
      >
        <span class="text-lg font-extrabold text-brand" aria-hidden="true">{{ picked === p.slug ? '>' : '' }}</span>
        <span class="flex min-w-0 flex-col gap-1">
          <span class="text-base font-extrabold tracking-[-0.06em] text-brand sm:text-lg sm:tracking-[-0.05em]">{{ p.dir }}</span>
          <span class="text-xs text-muted">{{ p.what }}</span>
        </span>
        <span class="whitespace-nowrap text-[13px] font-semibold tracking-[-0.04em] text-fg sm:text-sm sm:tracking-normal">from {{ usd(floor(p.slug)) }}/GB</span>
      </button>
      <p class="mt-1 text-[15px] text-muted">One wallet pays for all three.</p>
    </div>

    <div id="pool-panel" class="flex flex-col gap-6 rounded-lg border-2 border-line bg-surface p-6 sm:p-7" role="tabpanel" :aria-label="pool.name">
      <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 class="font-term text-2xl font-extrabold tracking-[-0.05em]">{{ pool.name }}</h3>
        <span class="font-term text-3xl font-extrabold tracking-[-0.06em] text-brand">from {{ usd(floor(pool.slug)) }}<span class="text-base tracking-normal">/GB</span></span>
      </div>
      <p class="text-lg text-soft">{{ pool.summary }}</p>
      <dl class="kv border-t border-line pt-5">
        <template v-for="row in pool.rows" :key="row[0]">
          <dt>{{ row[0] }}</dt><dd>{{ row[1] }}</dd>
        </template>
        <dt>billing</dt><dd>per GB from one wallet</dd>
        <dt>your rate</dt><dd>lower after a larger top-up</dd>
      </dl>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-3">
        <NuxtLink :to="localePath('/register')" class="btn-term !text-[13px]">Open a {{ pool.slug }} line</NuxtLink>
        <NuxtLink v-if="page" :to="localePath(`/${page.slug}`)" class="font-term text-sm text-brand underline underline-offset-4">More about {{ pool.name.toLowerCase() }} proxies</NuxtLink>
      </div>
    </div>
  </div>
</template>
