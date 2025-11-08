<script setup lang="ts">
    import { Flex } from '@/components';
    import { ref } from 'vue';

    const props = defineProps<{
        modelValue: boolean
    }>();

    let emit = defineEmits<{
        'update:modelValue': [value: boolean];
    }>();

    let isHover = ref<boolean>(false);
    const toggle = () => emit('update:modelValue', !props.modelValue);
    const hoverOut = () => isHover.value = false;
    const hoverOn = () => isHover.value = true;

</script>

<template>
    
    <Flex 
        @click="toggle" 
        @mouseleave="hoverOut" 
        @mouseenter="hoverOn" >
        <Flex class="switch">
            <i :class="{
                'switch__item': true,
                'switch__item--active': modelValue,
                'switch__item--hover' : isHover
            }"></i>
        </Flex>
        <label class="switch__label Bold-18">
            <slot></slot>
        </label>
    </Flex>

</template>

<style lang="scss">
    .switch {
        --radius: 26px;
        --width:  52px;
        background-color: var(--violet);
        border-radius: var(--radius );
        cursor: pointer;
        height: var(--radius);
        width: var(--width);

        &--hover {
            background-color: var(--violet-light);
        }

        &__item {
            background-color: var(--white);
            border: 2px solid var(--violet);
            border-radius: 50%;
            height: var(--radius);
            width: var(--radius);
        
            &--active {
                margin-left: calc(var(--width) - var(--radius));
            }
        
            &--hover {
                background-color: var(--violet-light);
            }
        }
        
        &__label {
            cursor: pointer;
        }
    }
</style>