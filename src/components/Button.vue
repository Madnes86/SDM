<script setup lang="ts">

    const {
        isDisabled = false
    } = defineProps<{
        isDisabled: boolean
    }>();

</script>

<template>
    <button 
        :disabled="isDisabled" 
        :class="['button', isDisabled ? 'disabled' : 'active']">
        <slot></slot>
    </button>
</template>

<style>
    .button {
        background-color: var(--violet);
        border: none;
        border-radius: var(--radius);
        cursor: pointer;
        color: var(--white);
        padding: 20px 32px;
        font-size: 18px;
        font-style: normal;
        font-weight: 700;
        line-height: 20px;
    }
    .active:hover {
        background-color: var(--violet-light);
    }
    .active:active {
        background-color: var(--violet-light);
        border: 2px solid var(--violet);
    }
    .disabled {
        background-color: var(--black);
        cursor: no-drop;
    }
</style>