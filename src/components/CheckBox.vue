<script setup lang="ts">
    import { Flex }  from '@/components';
    import { Check } from '@/svg';
    import { ref } from 'vue';

    const props = defineProps<{
        modelValue: boolean;
    }>();

    let isHover = ref<boolean>(false);

    const emit = defineEmits(['update:modelValue']);

    const hoverOut = () => isHover.value = false;
    const hoverOn  = () => isHover.value = true;

    function toggle() {
        emit('update:modelValue', !props.modelValue);
    }

</script>

<template>

    <Flex class="checkbox">
        <button 
            @click="toggle" 
            @mouseleave="hoverOut" 
            @mouseenter="hoverOn" 
            :class="['checkbox__control', modelValue && 'checkbox__control--checked', isHover && 'checkbox__control--hovered']">
            <Check v-if="modelValue" stroke="var(--white)" />
        </button>
        <label 
            @click="toggle" 
            @mouseenter="hoverOn" 
            @mouseleave="hoverOut" 
            :class="['Bold-16', 'checkbox__label', isHover && 'checkbox__label--hovered']">
            <slot></slot>
        </label>
    </Flex>

</template>

<style lang="scss">
    .checkbox {
        $self: &;

        align-items: start;
        color: var(--black);
        cursor: pointer;
        width: 100%;
        gap: 10px;

        &__control {
            border: 2px solid var(--violet-light);
            border-radius: 6px;
            background-color: transparent;
            height: 24px;
            margin: 2px;
            min-width: 24px;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            position: relative;
            padding: 2px;

            &:hover {
                border-color: var(--violet);
                transform: scale(1.05);
            }

            &:active {
                transform: scale(0.95);
            }

            &:focus-visible {
                outline: 2px solid var(--violet);
                outline-offset: 2px;
            }

            &--checked {
                border-color: var(--violet);
                background-color: var(--violet);

                &:hover {
                    background-color: var(--violet-dark);
                    border-color: var(--violet-dark);
                }
            }

            &--hovered {
                border-color: var(--violet);
                box-shadow: 0 0 0 2px rgba(68, 10, 143, 0.1);
            }
        }

        &__icon {
            width: 16px;
            height: 16px;
            opacity: 0;
            animation: check-appear 0.2s ease forwards;

            @keyframes check-appear {
                from {
                    opacity: 0;
                    transform: scale(0.8);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
        }

        &__label {
            cursor: pointer;
            user-select: none;
            line-height: 1.4;
            transition: color 0.3s ease;
            flex: 1;

            &:hover {
                color: var(--violet);
            }

            &--hovered {
                color: var(--violet);
            }

            #{$self}__control--checked + & {
                font-weight: 600;
            }
        }

        &--disabled {
            opacity: 0.6;
            pointer-events: none;
            cursor: not-allowed;

            #{$self}__control,
            #{$self}__label {
                cursor: not-allowed;
            }
        }

        &--error {
            #{$self}__control {
                border-color: var(--red);
            }

            #{$self}__label {
                color: var(--red);
            }
        }

        &--small {
            #{$self}__control {
                height: 20px;
                min-width: 20px;
            }

            #{$self}__icon {
                width: 12px;
                height: 12px;
            }
        }

        &--large {
            #{$self}__control {
                height: 28px;
                min-width: 28px;
            }

            #{$self}__icon {
                width: 18px;
                height: 18px;
            }
        }
    }
</style>