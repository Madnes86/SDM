<script setup lang="ts">
    import { Flex, Button } from '@/components';

    const BUTTON: string = 'REGISTER AGAIN';
</script>

<template>
    <Flex col class="again">
        <h1 class="title">
            <slot></slot>
        </h1>
        <a href="/">
            <Button>{{ BUTTON }}</Button>
        </a>
    </Flex>
</template>

<style>
    .title {
        color: var(--black);
    }
    .again {
        align-items: center;
        justify-content: center;
        height: 100vh;
        margin: auto;
        width: fit-content;
        gap: 30px;
    }
</style>