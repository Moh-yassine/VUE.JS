/**
 * Store Pinia pour la gestion des concerts
 * Auteur: Mohamed Maliji
 * 
 * Ce store gère l'état et les actions liées aux concerts
 * avec communication avec l'API backend
 */

import { defineStore } from 'pinia'
import axios from 'axios'

// Configuration de l'API
const API_BASE_URL = 'http://localhost:3001/api'

export const useConcertsStore = defineStore('concerts', {
  // État initial du store
  state: () => ({
    concerts: [], // Liste de tous les concerts
    loading: false, // État de chargement
    error: null, // Messages d'erreur
    selectedConcert: null, // Concert sélectionné pour modification
    filterStyle: '', // Filtre par style musical
    filterArtiste: '' // Filtre par artiste
  }),

  // Getters - propriétés calculées
  getters: {
    /**
     * Retourne les concerts filtrés selon les critères sélectionnés
     */
    filteredConcerts: (state) => {
      let filtered = state.concerts

      // Filtrage par style musical
      if (state.filterStyle) {
        filtered = filtered.filter(concert => 
          concert.style.toLowerCase() === state.filterStyle.toLowerCase()
        )
      }

      // Filtrage par artiste
      if (state.filterArtiste) {
        const artisteId = parseInt(state.filterArtiste)
        filtered = filtered.filter(concert => 
          concert.artistesIds && concert.artistesIds.includes(artisteId)
        )
      }

      return filtered
    },

    /**
     * Retourne la liste des styles musicaux uniques
     */
    uniqueStyles: (state) => {
      const styles = state.concerts.map(concert => concert.style)
      return [...new Set(styles)].sort()
    },

    /**
     * Retourne le nombre total de concerts
     */
    totalConcerts: (state) => state.concerts.length,

    /**
     * Retourne le nombre de concerts filtrés
     */
    filteredConcertsCount: (state) => {
      return state.filteredConcerts.length
    }
  },

  // Actions - méthodes pour modifier l'état
  actions: {
    /**
     * Récupère tous les concerts depuis l'API
     */
    async fetchConcerts() {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.get(`${API_BASE_URL}/concerts`)
        this.concerts = response.data
      } catch (error) {
        this.error = 'Erreur lors du chargement des concerts'
        console.error('Erreur fetchConcerts:', error)
      } finally {
        this.loading = false
      }
    },

    /**
     * Récupère un concert par son ID
     */
    async fetchConcertById(id) {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.get(`${API_BASE_URL}/concerts/${id}`)
        this.selectedConcert = response.data
        return response.data
      } catch (error) {
        this.error = 'Erreur lors du chargement du concert'
        console.error('Erreur fetchConcertById:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Crée un nouveau concert
     */
    async createConcert(concertData) {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.post(`${API_BASE_URL}/concerts`, concertData)
        this.concerts.push(response.data)
        return response.data
      } catch (error) {
        this.error = 'Erreur lors de la création du concert'
        console.error('Erreur createConcert:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Met à jour un concert existant
     */
    async updateConcert(id, concertData) {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.put(`${API_BASE_URL}/concerts/${id}`, concertData)
        
        // Mise à jour du concert dans la liste locale
        const index = this.concerts.findIndex(concert => concert.id === id)
        if (index !== -1) {
          this.concerts[index] = response.data
        }
        
        return response.data
      } catch (error) {
        this.error = 'Erreur lors de la mise à jour du concert'
        console.error('Erreur updateConcert:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Supprime un concert
     */
    async deleteConcert(id) {
      this.loading = true
      this.error = null
      
      try {
        await axios.delete(`${API_BASE_URL}/concerts/${id}`)
        
        // Suppression du concert de la liste locale
        const index = this.concerts.findIndex(concert => concert.id === id)
        if (index !== -1) {
          this.concerts.splice(index, 1)
        }
        
        return true
      } catch (error) {
        this.error = 'Erreur lors de la suppression du concert'
        console.error('Erreur deleteConcert:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Définit le filtre par style musical
     */
    setStyleFilter(style) {
      this.filterStyle = style
    },

    /**
     * Définit le filtre par artiste
     */
    setArtisteFilter(artisteId) {
      this.filterArtiste = artisteId
    },

    /**
     * Efface tous les filtres
     */
    clearFilters() {
      this.filterStyle = ''
      this.filterArtiste = ''
    },

    /**
     * Calcule le nombre de jours restants avant un concert
     */
    getDaysUntilConcert(concertDate) {
      const now = new Date()
      const concert = new Date(concertDate)
      const diffTime = concert - now
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays
    },

    /**
     * Efface les erreurs
     */
    clearError() {
      this.error = null
    }
  }
})
