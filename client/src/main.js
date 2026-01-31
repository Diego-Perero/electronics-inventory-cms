// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify' // Importa Vuetify desde el archivo de configuración

createApp(App).use(router).use(vuetify).mount('#app') // Usa Vuetify en tu instancia de Vue
