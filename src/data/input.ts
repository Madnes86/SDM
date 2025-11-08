import { ref, type Ref } from 'vue';

export const INPUTS = [
    {
        label: 'First name',
        placeholder: 'Tomas',
        type: 'text',
        value: ref(''),
        error: ref(''),
        validate: function(v: string, isShow: boolean) {
            if (isShow) {
                this.error.value = v.length < 2 ? 'Please enter a valid value, < 2' : '';
            }
            return this.error.value;
        }
    },
    {
        label: 'Last name', 
        placeholder: 'Edison',
        type: 'text',
        value: ref(''),
        error: ref(''),
        validate: function(v: string, isShow: boolean) {
            if (isShow) {
                this.error.value = v.length < 2 ? 'Please enter a valid value, < 2' : '';
            }
            return this.error.value;
        }
    },
    {
        label: 'Email',
        placeholder: 'email@email.ru',
        type: 'text',
        value: ref(''),
        error: ref(''),
        validate: function(v: string, isShow: boolean) {
            if (isShow) {
                this.error.value = !v.includes('@') ? 'Please enter a valid value, use @' : '';
            }
            return this.error.value;
        }
    },
    {
        label: 'Password',
        placeholder: '••••••••',
        type: 'password',
        value: ref(''),
        error: ref(''),
        validate: function(v: string, isShow: boolean) {
            if (isShow) {
                this.error.value = v.length < 4 ? 'Please enter a valid value, > 6' : '';
            }
            return this.error.value;
        }
    },
    {
        label: 'Copy password',
        placeholder: '••••••••', 
        type: 'password',
        value: ref(''),
        error: ref(''),
        validate: function(v: string, isShow: boolean) {
            if (isShow) {
                this.error.value = v.length < 4 ? 'Please enter a valid value, > 6' : '';
            }
            return this.error.value;
        }
    }
];
export const TITLE:      string = 'Register for CineWorld';
export const CATEGORIES: string = 'Select your favourite genre';
export const CHECKBOXS:  string[] = [
        'Subscribe to the latest updates of site materials',
        'I accept the terms of the <a href="/Policy">"Personal Data Processing Policy"</a> and, for the purpose of establishing feedback with me, I consent to the processing of my personal data.'
    ];
export const PLACEHOLDER: string = 'Favorite genre';
export const BUTTON_TEXT: string = 'REGISTER'; 