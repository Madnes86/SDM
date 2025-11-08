<script setup lang="ts">
    import { computed, ref } from 'vue';
    import { MONTHS, DAYS, LABEL } from '@/data/calendar';
    import { Arrow } from '@/svg';
    import { 
        Flex, 
        Input, 
        DropDown 
    } from '@/components';

    let isShow = ref<boolean>(false);
    let selectedYear = ref<number>(new Date().getFullYear());
    let selectedMonth = ref<number>(new Date().getMonth());
    let selectedDay = ref<number>(new Date().getDate());
    let selectedData = ref<string>('');

    const years = computed(() => {
        const currentYear = new Date().getFullYear();
        return Array.from({ length: 10 }, (_, i) => (currentYear - i).toString());
    });


    let weeks = computed(() => {
        const firstDay = new Date(selectedYear.value, selectedMonth.value, 1);
        const lastDay = new Date(selectedYear.value, selectedMonth.value + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() -1;
        const weeksArray = [];
        let week = [];
        for (let i = 0; startingDay > i; i++) {
            week.push(0);
        }
        for (let day = 1; daysInMonth >= day; day++) {
            week.push(day);
            if (week.length == 7) {
                weeksArray.push([...week]);
                week = [];
            }
        }
        if (week.length > 0) {
            while (week.length < 7) {
                week.push(0);
            }
            weeksArray.push(week);
        }
        return weeksArray;
    });

    function toggle() {
        isShow.value = !isShow.value;
        isShow.value ? disableScroll() : enableScroll();
    }

    const disableScroll = () => document.body.style.overflow = 'hidden';
    const enableScroll  = () => document.body.style.overflow = '';

    function setDay(day: number) {
        if (day === 0) return;
        selectedDay.value = day;
        updateSelectedData();
        toggle();
    };
    function updateSelectedData() {
        const month = (selectedMonth.value + 1).toString().padStart(2, '0');
        const day = selectedDay.value.toString().padStart(2, '0');
        selectedData.value = `${day}.${month}.${selectedYear.value}`;
    };
    function prevMonth() {
        if (selectedMonth.value === 0) {
            selectedMonth.value = 11;
            selectedYear.value--;
        } else {
            selectedMonth.value--;
        }
        updateSelectedData();
    };
    function nextMonth() {
        if (selectedMonth.value === 11) {
            selectedMonth.value = 0;
            selectedYear.value++;
        } else {
            selectedMonth.value++;
        }
        updateSelectedData();
    };
    function setYear(year: string) {
        selectedYear.value = parseInt(year);
        updateSelectedData();
    };

    updateSelectedData();
</script>

<template>

    <Input 
        v-model="selectedData" 
        readonly
        type="text"
        @click="toggle" 
        >{{ LABEL }}
    </Input>

    <Flex 
        v-if="isShow" 
        @click="toggle" 
        class="wrapper">
        <Flex @click.stop col class="calendar">
            <Flex space class="calendar__header">
                <p class="calendar__selectedMonth Bold-16">{{  MONTHS[selectedMonth] }}</p>
                <DropDown 
                    :items="years"
                    @update:modelValue="setYear"
                    isInput
                    class="calendar__years"
                    >
                    <p class="calendar__selectedMonth Bold-16">
                        {{ selectedYear }}
                    </p>
                </DropDown>
                <Flex class="calendar__nav">
                    <Arrow @click="prevMonth" isLine stroke="var(--violet)"/>
                    <Arrow @click="nextMonth" isLine :style="{ transform: `rotate(180deg)` }" stroke="var(--violet)" />
                </Flex>
            </Flex>
            <Flex col>
                <Flex>
                    <Flex v-for="day in DAYS" class="calendar__day--week Regular-16">{{ day }}</Flex>
                </Flex>
                <Flex v-for="week in weeks">
                    <Flex 
                        @click="setDay(day)" 
                        v-for="day in week" 
                        :class="[day == selectedDay && 'selectedDay', 'calendar__day', 'Bold-16']"
                        >{{ day }}
                    </Flex>
                </Flex>
            </Flex>
        </Flex>
    </Flex>

</template>

<style lang="scss">
    .wrapper {
        align-items: center !important;
        background-color: #00000072;
        cursor: pointer;
        position: fixed;
        top: 0;
        right: 0;
        justify-content: center;
        height: 100vh;
        width: 100vw;
        z-index: 2;
    }
    .calendar {
        background-color: var(--white);
        border: 2px solid var(--violet);
        border-radius: var(--radius);
        padding: 12px;
        z-index: 3;

        &__nav > *:hover {
            transition: all 0.1s ease;
            opacity: 0.7;
        }
        &__header {
            padding: 9px 12px;
            width: 100%;
        }
        &__selectedMonth {
            color: var(--violet);
        }
        &__selecteedYear {
            color: var(--violet-light);
        }
        &__day--week {
            color: var(--violet-light);
            height: 26px;
            justify-content: center;
            width: 56px;
        }
        &__day {
            border-radius: calc(var(--radius) / 2);
            color: var(--violet);
            justify-content: center;
            height: 54px;
            width: 56px;

            &:hover {
                background-color: var(--violet-light);
                color: var(--white);
            }
        }
        
    }
    .selectedDay {
        background-color: var(--violet);
        color: var(--white);
    }
    @media (max-width: 768px) {
        .calendar__day--week {
            width: 35px;
        }
        .calendar__day {
            height: 35px;
            width: 35px;
        }
    }
</style>
