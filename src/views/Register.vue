<script setup lang="ts">
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';
    import { Arrow, Cross } from '@/svg';
    import { 
        Flex, 
        Input, 
        Calendar, 
        DropDown, 
        CheckBox, 
        Button 
    } from '@/components';
    import { 
        INPUTS, 
        TITLE, 
        CATEGORIES, 
        CHECKBOXS,
        PLACEHOLDER,
        BUTTON_TEXT
    } from '@/data/input.ts';

    let termCheck = ref<boolean>(false);
    let subCheck = ref<boolean>(false);
    let router = useRouter();
    let showValid = ref<boolean>(false);
    let isValid = ref<boolean>(true);
    let isRotate = ref<boolean>(false);
    let selectedItem = ref<string>('');

    function validate() {
        showValid.value = true;

        INPUTS.forEach(input => {
            const errorMessage = input.validate(input.value.value, showValid.value);
            if (errorMessage) {
                isValid.value = false;
            }
        });



        if (isValid.value && termCheck.value) {
            router.push('/access');
        }
    }

    function clear(i: number) {
        const el = INPUTS[i];
        if (el) {
            el.value.value = '';
        }
    }

    const toggle = () => isRotate.value = !isRotate.value;

</script>

<template>

    <Flex col class="register">
        <h1>{{ TITLE }}</h1>
            <form action="" method="post" class="form">
                <template v-for="({label, placeholder, type, value, error}, i) in INPUTS">
                    <Input 
                        v-model="value.value" 
                        :placeholder="placeholder" 
                        :id="label" 
                        :type="type"
                        :error="error.value"
                        required  
                        >
                        {{ label }}
                        <template #icon>
                            <Cross @click="clear(i)" v-if="value.value" stroke="var(--black)" />
                        </template>
                    </Input>
                    <Calendar v-if="i == 1" /> 
                </template>
            </form>
            <DropDown v-model="selectedItem" @click="toggle" :items="['Comedy', 'Horror', 'Adventure', 'Documentary', 'Cartoon']" isInput>
                <Input 
                    v-model="selectedItem"
                    :placeholder="PLACEHOLDER"
                    readonly
                    type="text"
                    >
                    {{ CATEGORIES }}
                <template #icon>
                    <Arrow :style="isRotate && 'transform: rotate(180deg)'" :class="['dropdown__arrow', isRotate && 'dropdown__arrow--open']" stroke="var(--black)" />
                </template>
            </Input>
            </DropDown>
            <Flex col>
                <CheckBox v-model="subCheck">{{ CHECKBOXS[0] }}</CheckBox>
                <CheckBox v-model="termCheck">
                    <span v-html="CHECKBOXS[1]"></span>
                </CheckBox>
            </Flex>
        <Button 
            @click="validate" 
            :isDisabled="!termCheck"
            >{{ BUTTON_TEXT }}
        </Button>
    </Flex>

</template>

<style>
    .register {
        padding: 50px;
        margin: 0 auto;
        max-width: 1200px;
        gap: 30px;
    }
    .register > h1 {
        color: var(--violet);
    }
    form {
        display: grid;
        width: 100%;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
    }
    @media (max-width: 768px) {
        .register {
            padding: 50px 20px;
        }
        form {
            grid-template-columns: 1fr;
        }
    }
</style>