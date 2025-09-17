/**
 * Store Pinia pour la gestion du line-up temporaire
 * Auteur: Mohamed Maliji
 * 
 * Ce store gère un panier d'artistes sélectionnés pour un futur concert
 * Fonctionnalité bonus pour améliorer l'expérience utilisateur
 */

import { defineStore } from 'pinia'

export const useLineupStore = defineStore('lineup', {
  // État initial du store
  state: () => ({
    artistesSelectionnes: [], // Artistes dans le panier temporaire
    concertEnCours: null // Concert en cours de création/modification
  }),

  // Getters - propriétés calculées
  getters: {
    /**
     * Retourne le nombre d'artistes sélectionnés
     */
    nombreArtistes: (state) => state.artistesSelectionnes.length,

    /**
     * Retourne les IDs des artistes sélectionnés
     */
    artistesIds: (state) => state.artistesSelectionnes.map(a => a.id),

    /**
     * Retourne les artistes sélectionnés groupés par genre
     */
    artistesParGenre: (state) => {
      const grouped = {}
      state.artistesSelectionnes.forEach(artiste => {
        if (!grouped[artiste.genre]) {
          grouped[artiste.genre] = []
        }
        grouped[artiste.genre].push(artiste)
      })
      return grouped
    },

    /**
     * Vérifie si un artiste est déjà dans le line-up
     */
    isArtisteInLineup: (state) => {
      return (artisteId) => state.artistesSelectionnes.some(a => a.id === artisteId)
    },

    /**
     * Retourne le coût total estimé du line-up (estimation basée sur le nombre d'artistes)
     */
    coutEstime: (state) => {
      // Estimation : 1000€ par artiste (à adapter selon vos besoins)
      return state.artistesSelectionnes.length * 1000
    }
  },

  // Actions - méthodes pour modifier l'état
  actions: {
    /**
     * Ajoute un artiste au line-up temporaire
     */
    ajouterArtiste(artiste) {
      // Vérifier si l'artiste n'est pas déjà dans le line-up
      if (!this.artistesSelectionnes.find(a => a.id === artiste.id)) {
        this.artistesSelectionnes.push(artiste)
        console.log(`Artiste ${artiste.nom} ajouté au line-up`)
      } else {
        console.log(`L'artiste ${artiste.nom} est déjà dans le line-up`)
      }
    },

    /**
     * Retire un artiste du line-up temporaire
     */
    retirerArtiste(artisteId) {
      const index = this.artistesSelectionnes.findIndex(a => a.id === artisteId)
      if (index > -1) {
        const artiste = this.artistesSelectionnes[index]
        this.artistesSelectionnes.splice(index, 1)
        console.log(`Artiste ${artiste.nom} retiré du line-up`)
      }
    },

    /**
     * Vide complètement le line-up temporaire
     */
    viderLineup() {
      this.artistesSelectionnes = []
      console.log('Line-up vidé')
    },

    /**
     * Définit le concert en cours de création/modification
     */
    setConcertEnCours(concert) {
      this.concertEnCours = concert
    },

    /**
     * Efface le concert en cours
     */
    clearConcertEnCours() {
      this.concertEnCours = null
    },

    /**
     * Applique le line-up actuel au concert en cours
     */
    appliquerLineupAuConcert() {
      if (this.concertEnCours) {
        this.concertEnCours.artistesIds = this.artistesIds
        console.log('Line-up appliqué au concert en cours')
        return this.concertEnCours
      }
      return null
    },

    /**
     * Charge un line-up existant dans le panier temporaire
     */
    chargerLineup(artistesIds, artistesStore) {
      this.viderLineup()
      artistesIds.forEach(id => {
        const artiste = artistesStore.getArtisteById(id)
        if (artiste) {
          this.ajouterArtiste(artiste)
        }
      })
    },

    /**
     * Sauvegarde le line-up dans le localStorage pour persistance
     */
    sauvegarderLineup() {
      try {
        localStorage.setItem('lineup-temporaire', JSON.stringify(this.artistesSelectionnes))
        console.log('Line-up sauvegardé dans le localStorage')
      } catch (error) {
        console.error('Erreur lors de la sauvegarde du line-up:', error)
      }
    },

    /**
     * Charge le line-up depuis le localStorage
     */
    chargerLineupDepuisStorage() {
      try {
        const saved = localStorage.getItem('lineup-temporaire')
        if (saved) {
          this.artistesSelectionnes = JSON.parse(saved)
          console.log('Line-up chargé depuis le localStorage')
        }
      } catch (error) {
        console.error('Erreur lors du chargement du line-up:', error)
        this.artistesSelectionnes = []
      }
    }
  }
})
