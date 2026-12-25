<script setup lang="ts">
/**
 * There is no page per country: /locations names them all on one page, and an
 * address below it is a 404. A country gets a page here on the day somebody has
 * written copy that is true of that country only, never from a template.
 */
throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
</script>

<template><div /></template>
