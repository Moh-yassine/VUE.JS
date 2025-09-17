/**
 * Point d'entrée principal de l'application VueJS
 * Auteur: Mohamed Maliji
 * 
 * Configuration de l'application avec Vue Router, Pinia et Bootstrap
 */

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Bootstrap et FontAwesome sont maintenant chargés via CDN dans index.html

// Création de l'application Vue avec les plugins
const app = createApp(App)

// Configuration de Pinia pour la gestion d'état
app.use(createPinia())

// Configuration du router pour la navigation
app.use(router)

// Montage de l'application
app.mount('#app')
