<script setup lang="ts">

    defineProps<{stroke: string}>();

</script>

<template>

    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.059 3.5L3.58838 12.5M12.059 12.5L3.58838 3.5" 
        :stroke="stroke" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="round"/>
    </svg>

</template>