/**
 * Store Pinia pour la gestion des artistes
 * Auteur: Mohamed Maliji
 * 
 * Ce store gère l'état et les actions liées aux artistes
 * avec communication avec l'API backend
 */

import { defineStore } from 'pinia'
import axios from 'axios'

// Configuration de l'API
const API_BASE_URL = 'http://localhost:3001/api'

export const useArtistesStore = defineStore('artistes', {
  // État initial du store
  state: () => ({
    artistes: [], // Liste de tous les artistes
    loading: false, // État de chargement
    error: null, // Messages d'erreur
    selectedArtiste: null, // Artiste sélectionné pour modification
    filterGenre: '' // Filtre par genre musical
  }),

  // Getters - propriétés calculées
  getters: {
    /**
     * Retourne les artistes filtrés selon le genre sélectionné
     */
    filteredArtistes: (state) => {
      if (!state.filterGenre) {
        return state.artistes
      }
      
      return state.artistes.filter(artiste => 
        artiste.genre.toLowerCase() === state.filterGenre.toLowerCase()
      )
    },

    /**
     * Retourne la liste des genres musicaux uniques
     */
    uniqueGenres: (state) => {
      const genres = state.artistes.map(artiste => artiste.genre)
      return [...new Set(genres)].sort()
    },

    /**
     * Retourne le nombre total d'artistes
     */
    totalArtistes: (state) => state.artistes.length,

    /**
     * Retourne le nombre d'artistes filtrés
     */
    filteredArtistesCount: (state) => {
      return state.filteredArtistes.length
    },

    /**
     * Retourne un artiste par son ID
     */
    getArtisteById: (state) => {
      return (id) => state.artistes.find(artiste => artiste.id === id)
    }
  },

  // Actions - méthodes pour modifier l'état
  actions: {
    /**
     * Récupère tous les artistes depuis l'API
     */
    async fetchArtistes() {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.get(`${API_BASE_URL}/artistes`)
        this.artistes = response.data
      } catch (error) {
        this.error = 'Erreur lors du chargement des artistes'
        console.error('Erreur fetchArtistes:', error)
      } finally {
        this.loading = false
      }
    },

    /**
     * Récupère un artiste par son ID
     */
    async fetchArtisteById(id) {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.get(`${API_BASE_URL}/artistes/${id}`)
        this.selectedArtiste = response.data
        return response.data
      } catch (error) {
        this.error = 'Erreur lors du chargement de l\'artiste'
        console.error('Erreur fetchArtisteById:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Crée un nouvel artiste
     */
    async createArtiste(artisteData) {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.post(`${API_BASE_URL}/artistes`, artisteData)
        this.artistes.push(response.data)
        return response.data
      } catch (error) {
        this.error = 'Erreur lors de la création de l\'artiste'
        console.error('Erreur createArtiste:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Met à jour un artiste existant
     */
    async updateArtiste(id, artisteData) {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.put(`${API_BASE_URL}/artistes/${id}`, artisteData)
        
        // Mise à jour de l'artiste dans la liste locale
        const index = this.artistes.findIndex(artiste => artiste.id === id)
        if (index !== -1) {
          this.artistes[index] = response.data
        }
        
        return response.data
      } catch (error) {
        this.error = 'Erreur lors de la mise à jour de l\'artiste'
        console.error('Erreur updateArtiste:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Supprime un artiste
     */
    async deleteArtiste(id) {
      this.loading = true
      this.error = null
      
      try {
        await axios.delete(`${API_BASE_URL}/artistes/${id}`)
        
        // Suppression de l'artiste de la liste locale
        const index = this.artistes.findIndex(artiste => artiste.id === id)
        if (index !== -1) {
          this.artistes.splice(index, 1)
        }
        
        return true
      } catch (error) {
        this.error = 'Erreur lors de la suppression de l\'artiste'
        console.error('Erreur deleteArtiste:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Définit le filtre par genre musical
     */
    setGenreFilter(genre) {
      this.filterGenre = genre
    },

    /**
     * Efface le filtre par genre
     */
    clearGenreFilter() {
      this.filterGenre = ''
    },

    /**
     * Efface les erreurs
     */
    clearError() {
      this.error = null
    }
  }
})
