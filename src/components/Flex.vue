<script setup lang="ts">

    const {
        col = false
    } = defineProps<{
        col?: boolean;
    }>();
    
</script>

<template>
    <div :class="['row', col && 'col']">
        <slot></slot>
    </div>
</template>

<style>
    .row {
        align-items: center;
        display: flex;
        gap: 8px;
    }
    .col {
        flex-direction: column;
    }
</style>