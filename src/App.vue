<script setup lang="ts">
    import { Header, Switch } from '@/components';
    import { provide, ref, watch } from 'vue';

    let isDark = ref<boolean>(false);

    const save = localStorage.getItem('theme');

    if (!save || isDark.value != Boolean(save)) {
        localStorage.setItem('theme', isDark.toString());
    }
    if (save) {
        isDark.value = Boolean(save);
    } else {
        localStorage.setItem('theme', isDark.toString());
    }

    provide('theme', {
        isDark
    });

    watch(isDark, (state) => {
        if (state) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
    }, { immediate: true });
    document.body.style = 'background: var(--blue)';

</script>

<template>

    <Header>
        <Switch v-model="isDark">Dark theme</Switch>
    </Header>
    <router-view></router-view>

</template>

<style>
    * {
        font-family: "Space Mono", monospace;
        box-sizing: border-box;
    }

    body, h1, p {
        margin: 0;
    }
    a {
        color: var(--black);
    }
    a:hover {
        color: var(--violet);
    }
    a:visited {
        color: var(--violet-light);
    }
    /* Color */
    :root {
        --black: #242527;
        --violet: #440A8F;
        --blue: #ECF6FE;
        --white: #FFFFFF;
        --violet-light: #8F6CBC;
        --red: #E7472D;

        --radius: 10px;
    }
    
    .dark {
        --black: #BD9BE9;
        --violet: #AA70F5;
        --blue: #081D2F;
        --white: #000000;
        --violet-light: #ECF6FE;
        --red: #E7472D;
    }
    /* No use Title */
    h1 {
        font-size: 28px;
        font-style: normal;
        font-weight: 700;
        line-height: 32px;
    }
    .Regular-16 {
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%;
    }
    .Regular-14 {
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 140%;
    }
    .Bold-18 {
        font-size: 18px;
        font-style: normal;
        font-weight: 700;
        line-height: 160%;
    }
    .Bold-16 {
        font-size: 16px;
        font-style: normal;
        font-weight: 700;
        line-height: 160%;
    }
    .Bold-14 {
        font-size: 14px;
        font-style: normal;
        font-weight: 700;
        line-height: 160%;
    }

    /* animation */
    * {
        transition: all 0.35s ease;
    }

</style>
