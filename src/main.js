import { createApp } from 'vue'
import App from './App.vue'
import {createPinia} from "pinia";
import('bootstrap/dist/js/bootstrap.bundle.js')
import('bootstrap/dist/css/bootstrap.css')

createApp(App)
    .use(createPinia())
    .mount('#app')
