<script setup lang="ts">
    import { Flex } from '@/components';
    import Logo from '@/svg/Logo.vue';

    const TITLE: string = 'CineWorld';

</script>

<template>

    <Flex space class="header">
        <a href="/" class="header__logo">
            <Flex>
                <Logo stroke="var(--violet)" />
                <h1 class="header__title">{{ TITLE }}</h1>
            </Flex>
        </a>
        <slot></slot>
    </Flex>

</template>

<style lang="scss">
    .header {
        border-bottom: 1px solid var(--violet);
        color: var(--violet); 
        padding: 16px 50px;
        justify-content: space-between;
        margin: 0 auto;
        max-width: 1200px;

        &__logo {
            text-decoration: none;
        }
        &__title {
            color: var(--violet);
        }
    }
    @media (max-width: 768px) {
        .header {
            padding: 16px 20px;
        }
    }
</style>