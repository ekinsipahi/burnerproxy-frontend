<script setup lang="ts">
/** The start of a SOCKS5 connection, byte by byte, as curl 8.5 sent it to a test proxy (RFC 1928 and 1929). */
const LINES: Array<[string, string, string]> = [
  ['>', '05 03 00 01 02', 'SOCKS5. I know three ways in.'],
  ['<', '05 02', 'With a password, please.'],
  ['>', '01 04 USER 04 PASS', 'Here it is.'],
  ['<', '01 00', 'Fine.'],
  ['>', '05 01 00 03 0b ifconfig.me 01 bb', 'Open port 443 at that name.'],
  ['<', '05 00 00 01 00 ...', 'Open. From here on it is your traffic.'],
]
</script>

<template>
  <TermWindow title="socks5 · six messages and you are out">
    <ol class="grid gap-3.5">
      <li v-for="[way, bytes, means] in LINES" :key="means" class="grid grid-cols-[1.1rem_minmax(0,1fr)] gap-x-2">
        <span :class="way === '>' ? 'term-amber' : 'term-dim'" aria-hidden="true">{{ way }}</span>
        <span class="grid">
          <span class="font-semibold" :class="way === '>' ? 'term-amber' : 'text-term-fg'">{{ bytes }}</span>
          <span class="text-term-muted">{{ means }}</span>
        </span>
      </li>
    </ol>
    <template #footer>
      <span class="font-term text-[15px] text-term-soft">0b is 11, the length of the name. 01 bb is 443.</span>
    </template>
  </TermWindow>
</template>
