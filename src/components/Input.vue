<script setup lang="ts">
    import { Flex } from '@/components';

    const { 
        required = false,
        readonly = false
    } = defineProps<{
        modelValue:   string
        placeholder?: string;
        id?:          string;
        type:         'text' | 'password';
        required?:    boolean;
        error?:       string;
        readonly?:    boolean;
    }>();

    const emit = defineEmits(['update:modelValue']);

    function clear() {
        emit('update:modelValue', '');
    };

</script>

<template>

    <Flex col class="input">
        <label :for="id" class="Bold-16 input__label">
            <slot></slot>
        </label>
        <div class="input__body">
            <input 
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
                :value="modelValue"
                :placeholder="placeholder"
                :id="id"
                :type="type"
                :class="['Regular-16 input__field', error && 'input__field--error']"
                :readonly="readonly"
                >
            <span class="input__icon">
                <slot name="icon"></slot>
            </span>
            <span v-if="required" class="input__priority"></span>
        </div>
        <p v-if="error" class="Bold-14 input__error">{{ error }}</p>
    </Flex>

</template>

<style lang="scss">
    .input {
        $self: &;

        align-items: start;
        margin-bottom: 26px;
        position: relative;

        &__label {
            color: var(--black);
            margin-bottom: 8px;
        }

        &__body {
            position: relative;
            width: 100%;
        }

        &__field {
            color: var(--black);
            background-color: var(--white);
            border: 2px solid var(--violet-light);
            border-radius: 10px;
            outline: none;
            padding: 12px 20px;
            width: 100%;

            &--error {
                border-color: var(--red);
                color: var(--red);
            }

            &:hover {
                border-color: var(--violet);
            }

            &:focus {
                border-color: var(--violet);
            }
        }

        &__icon {
            position: absolute;
            top: 50%;
            right: 20px;
            height: 16px;
            transform: translateY(-50%);
        }

        &__required {
            position: absolute;
            right: 8px;
            top: 8px;
            height: 7px;
            width: 7px;
            background-color: var(--red);
            border-radius: 50%;
        }

        &__error {
            position: absolute;
            bottom: -26px;
            left: 0;
            color: var(--red);
            margin: 4px 0 0;
        }
    }
</style>