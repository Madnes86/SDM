<script setup lang="ts">
    import { Flex, Input } from '@/components';
    import { Arrow } from '@/svg';
    import { ref } from 'vue';

    const {
        items,
        // selectedItem,
        isInput = false, 
        modelValue
    } = defineProps<{
        items:       string[];
        // selectedItem: any;
        isInput?:    boolean;
        modelValue?: string;
    }>();
    
    const emit = defineEmits(['update:modelValue']);
    const dropdown = ref<HTMLElement>();
    let selectedItem = ref<string>(modelValue || '');
    let isShow = ref<boolean>(false);
    
    const toggle = () => isShow.value = !isShow.value;
    const close  = () => isShow.value = false;
    function selected(item: string) {
        selectedItem.value = item;
        emit('update:modelValue', item);
        close();
    }
    function clickOutside(e: MouseEvent) {
        if (dropdown.value && !dropdown.value?.contains(e.target as Node)) isShow.value = false;
    }

    document.addEventListener('click', clickOutside);

</script>

<template>

        <div class="dropdown" ref="dropdown">
            <span @click="toggle">
                <slot></slot>
            </span>

            <Flex v-if="isShow" col class="dropdown__menu">
                <Button 
                    v-for="item in items" 
                    @click="selected(item)" 
                    :class="['Regular-16 dropdown__item', item == selectedItem && 'dropdown__item--selected']"
                    >{{ item }}
                </Button>
            </Flex>
        </div>

</template>

<style lang="scss">
    .dropdown {
        $self: &;

        position: relative;
        width: 100%;

        &__arrow--open {
            transform: rotate(180deg);
        }

        &__menu {
            background-color: var(--white);
            border: 2px solid var(--violet);
            border-radius: var(--radius);
            padding: 20px;
            position: absolute;
            overflow-y: auto;
            left: 0;
            top: calc(100% - 16px);
            max-height: 260px;
            width: 100%;
            gap: 10px;
            z-index: 2;
        }

        &__item {
            background-color: var(--white);
            border: none;
            border-radius: 6px;
            color: var(--black);
            padding: 12px 16px;
            width: 100%;
            cursor: pointer;
            text-align: left;

            &:hover {
                background-color: var(--blue);
            }

            &--selected {
                background-color: var(--violet-light);
                color: var(--white);
                font-weight: 600;

                &:hover {
                    background-color: var(--violet);
                }
            }
        }

        &__menu::-webkit-scrollbar {
            width: 8px;
        }
        &__menu::-webkit-scrollbar-track {
            background: var(--blue);
            border-radius: 4px;
        }
        &__menu::-webkit-scrollbar-thumb {
            background-color: var(--violet);
            border-radius: 4px;

            &:hover {
                background-color: var(--violet);
            }
        }
    }
</style>