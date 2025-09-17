/**
 * Configuration du router Vue
 * Auteur: Mohamed Maliji
 * 
 * Définition des routes de l'application de gestion de concerts
 */

import { createRouter, createWebHistory } from 'vue-router'
import ConcertsList from '../views/ConcertsList.vue'
import ConcertForm from '../views/ConcertForm.vue'
import ArtistesList from '../views/ArtistesList.vue'
import ArtisteForm from '../views/ArtisteForm.vue'
import Home from '../views/Home.vue'

// Configuration des routes de l'application
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: 'Accueil - Gestion Concerts' }
  },
  {
    path: '/concerts',
    name: 'ConcertsList',
    component: ConcertsList,
    meta: { title: 'Liste des Concerts' }
  },
  {
    path: '/concerts/new',
    name: 'ConcertNew',
    component: ConcertForm,
    meta: { title: 'Nouveau Concert' }
  },
  {
    path: '/concerts/:id/edit',
    name: 'ConcertEdit',
    component: ConcertForm,
    meta: { title: 'Modifier Concert' },
    props: true
  },
  {
    path: '/artistes',
    name: 'ArtistesList',
    component: ArtistesList,
    meta: { title: 'Liste des Artistes' }
  },
  {
    path: '/artistes/new',
    name: 'ArtisteNew',
    component: ArtisteForm,
    meta: { title: 'Nouvel Artiste' }
  },
  {
    path: '/artistes/:id/edit',
    name: 'ArtisteEdit',
    component: ArtisteForm,
    meta: { title: 'Modifier Artiste' },
    props: true
  }
]

// Création du router avec l'historique web
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

// Garde de navigation pour mettre à jour le titre de la page
router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})

export default router
