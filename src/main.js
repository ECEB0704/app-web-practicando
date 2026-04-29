import { createApp } from 'vue';
import App from './App.vue';
import PrimeVue from 'primevue/config';
import Material from '@primeuix/themes/material';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';

// Componentes y Servicios de PrimeVue
import {
    Button, Card, SelectButton, Toolbar, Toast, ToastService
} from "primevue";

import i18n from "./i18n.js";

const app = createApp(App);

app.use(i18n)
    .use(PrimeVue, { theme: { preset: Material }, ripple: true })
    .use(ToastService);

// Registro con prefijo pv- (Requisito del examen)
app.component('pv-button', Button)
    .component('pv-card', Card)
    .component('pv-select-button', SelectButton)
    .component('pv-toolbar', Toolbar)
    .component('pv-toast', Toast);

app.mount('#app');