<!--
  Vue de liste des artistes
  Auteur: Mohamed Maliji
  
  Cette vue affiche tous les artistes avec filtres et actions CRUD
-->

<template>
  <div class="artistes-list">
    <!-- En-tête avec titre et bouton d'ajout -->
    <div class="text-center mb-4">
      <h1 class="h2 mb-3">
        <i class="fas fa-users text-success me-2"></i>
        Liste des Artistes
      </h1>
      <p class="text-muted mb-4">
        Gérez tous vos artistes et groupes musicaux
      </p>
      <router-link to="/artistes/new" class="btn btn-success btn-lg">
        <i class="fas fa-plus me-2"></i>
        Nouvel Artiste
      </router-link>
    </div>

    <!-- Filtres -->
    <div class="card mb-4">
      <div class="card-body">
        <div class="row g-3">
          <div class="col-md-6">
            <label for="genreFilter" class="form-label">
              <i class="fas fa-filter me-1"></i>
              Filtrer par genre
            </label>
            <select 
              id="genreFilter" 
              class="form-select" 
              v-model="selectedGenre"
              @change="applyGenreFilter"
            >
              <option value="">Tous les genres</option>
              <option v-for="genre in uniqueGenres" :key="genre" :value="genre">
                {{ genre }}
              </option>
            </select>
          </div>
          <div class="col-md-6 d-flex align-items-end">
            <button 
              class="btn btn-outline-secondary me-2" 
              @click="clearFilters"
              :disabled="!hasActiveFilters"
            >
              <i class="fas fa-times me-1"></i>
              Effacer
            </button>
            <button 
              class="btn btn-outline-violet" 
              @click="refreshData"
              :disabled="loading"
            >
              <i class="fas fa-sync-alt me-1" :class="{ 'fa-spin': loading }"></i>
              Actualiser
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Messages d'erreur -->
    <div v-if="error" class="alert alert-danger alert-dismissible fade show" role="alert">
      <i class="fas fa-exclamation-triangle me-2"></i>
      {{ error }}
      <button type="button" class="btn-close" @click="clearError"></button>
    </div>

    <!-- Statistiques -->
    <div class="row justify-content-center mb-4">
      <div class="col-lg-3 col-md-6 mb-3">
        <div class="card stats-card stats-card-primary">
          <div class="card-body text-center py-4">
            <i class="fas fa-users display-6 mb-3"></i>
            <h4 class="mb-2">{{ filteredArtistesCount }}</h4>
            <small>Artistes affichés</small>
          </div>
        </div>
      </div>
      <div class="col-lg-3 col-md-6 mb-3">
        <div class="card stats-card stats-card-primary">
          <div class="card-body text-center py-4">
            <i class="fas fa-music display-6 mb-3"></i>
            <h4 class="mb-2">{{ uniqueGenres.length }}</h4>
            <small>Genres musicaux</small>
          </div>
        </div>
      </div>
      <div class="col-lg-3 col-md-6 mb-3">
        <div class="card stats-card stats-card-primary">
          <div class="card-body text-center py-4">
            <i class="fas fa-user-friends display-6 mb-3"></i>
            <h4 class="mb-2">{{ totalMembres }}</h4>
            <small>Membres total</small>
          </div>
        </div>
      </div>
      <div class="col-lg-3 col-md-6 mb-3">
        <div class="card stats-card stats-card-primary">
          <div class="card-body text-center py-4">
            <i class="fas fa-compact-disc display-6 mb-3"></i>
            <h4 class="mb-2">{{ totalAlbums }}</h4>
            <small>Albums total</small>
          </div>
        </div>
      </div>
    </div>

    <!-- Liste des artistes -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-success" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
      <p class="mt-3 text-muted">Chargement des artistes...</p>
    </div>

    <div v-else-if="filteredArtistes.length === 0" class="text-center py-5">
      <i class="fas fa-user-slash text-muted display-1 mb-3"></i>
      <h3 class="text-muted">Aucun artiste trouvé</h3>
      <p class="text-muted">
        {{ hasActiveFilters ? 'Essayez de modifier vos filtres.' : 'Commencez par enregistrer votre premier artiste.' }}
      </p>
      <router-link v-if="!hasActiveFilters" to="/artistes/new" class="btn btn-success">
        <i class="fas fa-plus me-2"></i>
        Créer un artiste
      </router-link>
    </div>

    <div v-else class="row">
      <div class="col-lg-6 col-xl-4 mb-4" v-for="artiste in filteredArtistes" :key="artiste.id">
        <div class="card h-100 shadow-sm">
          <div class="card-header bg-light">
            <div class="d-flex justify-content-between align-items-center">
              <h6 class="card-title mb-0 text-success">{{ artiste.nom }}</h6>
              <span class="badge bg-secondary">{{ artiste.genre }}</span>
            </div>
          </div>
          <div class="card-body">
            <!-- Image de l'artiste (placeholder) -->
            <div class="text-center mb-3">
              <div class="bg-light rounded-circle d-inline-flex align-items-center justify-content-center" 
                   style="width: 80px; height: 80px;">
                <i class="fas fa-user text-muted display-6"></i>
              </div>
            </div>

            <!-- Informations de base -->
            <div class="mb-3">
              <i class="fas fa-map-marker-alt text-muted me-2"></i>
              <span v-if="artiste.origine">{{ artiste.origine }}</span>
              <span v-else class="text-muted">Origine non spécifiée</span>
            </div>

            <div class="mb-3">
              <i class="fas fa-user-friends text-muted me-2"></i>
              <span v-if="artiste.membres">{{ artiste.membres }} membre(s)</span>
              <span v-else class="text-muted">Nombre de membres non spécifié</span>
            </div>

            <div class="mb-3">
              <i class="fas fa-compact-disc text-muted me-2"></i>
              <span v-if="artiste.albumsCount">{{ artiste.albumsCount }} album(s)</span>
              <span v-else class="text-muted">Aucun album</span>
            </div>

            <!-- Biographie -->
            <div class="mb-3">
              <p class="card-text text-muted small">
                {{ truncateText(artiste.biographie, 120) }}
              </p>
            </div>

            <!-- Site web -->
            <div v-if="artiste.siteWeb" class="mb-3">
              <a :href="artiste.siteWeb" target="_blank" class="btn btn-outline-primary btn-sm">
                <i class="fas fa-external-link-alt me-1"></i>
                Site web
              </a>
            </div>

            <!-- Actions -->
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <i class="fas fa-calendar text-muted me-1"></i>
                <small class="text-muted">
                  {{ getConcertsCount(artiste.id) }} concert(s)
                </small>
              </div>
              <div class="btn-group btn-group-sm">
                <button 
                  class="btn btn-outline-info"
                  @click="showArtisteDetails(artiste)"
                  title="Détails"
                >
                  <i class="fas fa-eye"></i>
                </button>
                <router-link 
                  :to="`/artistes/${artiste.id}/edit`" 
                  class="btn btn-outline-success"
                  title="Modifier"
                >
                  <i class="fas fa-edit"></i>
                </router-link>
                <button 
                  class="btn btn-outline-danger" 
                  @click="confirmDelete(artiste)"
                  title="Supprimer"
                >
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de détails de l'artiste -->
    <div class="modal fade" id="artisteDetailsModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-user text-success me-2"></i>
              {{ selectedArtiste?.nom }}
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" v-if="selectedArtiste">
            <div class="row">
              <div class="col-md-4 text-center">
                <div class="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style="width: 120px; height: 120px;">
                  <i class="fas fa-user text-muted display-4"></i>
                </div>
                <h6 class="text-muted">{{ selectedArtiste.genre }}</h6>
              </div>
              <div class="col-md-8">
                <h6>Informations</h6>
                <ul class="list-unstyled">
                  <li class="mb-2">
                    <i class="fas fa-map-marker-alt text-muted me-2"></i>
                    <strong>Origine:</strong> {{ selectedArtiste.origine || 'Non spécifiée' }}
                  </li>
                  <li class="mb-2">
                    <i class="fas fa-user-friends text-muted me-2"></i>
                    <strong>Membres:</strong> {{ selectedArtiste.membres || 'Non spécifié' }}
                  </li>
                  <li class="mb-2">
                    <i class="fas fa-compact-disc text-muted me-2"></i>
                    <strong>Albums:</strong> {{ selectedArtiste.albumsCount || 0 }}
                  </li>
                  <li class="mb-2" v-if="selectedArtiste.siteWeb">
                    <i class="fas fa-globe text-muted me-2"></i>
                    <strong>Site web:</strong> 
                    <a :href="selectedArtiste.siteWeb" target="_blank" class="text-decoration-none">
                      {{ selectedArtiste.siteWeb }}
                    </a>
                  </li>
                </ul>
                
                <h6>Biographie</h6>
                <p class="text-muted">{{ selectedArtiste.biographie }}</p>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              Fermer
            </button>
            <router-link 
              v-if="selectedArtiste"
              :to="`/artistes/${selectedArtiste.id}/edit`" 
              class="btn btn-success"
            >
              <i class="fas fa-edit me-2"></i>
              Modifier
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de confirmation de suppression -->
    <div class="modal fade" id="deleteModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-exclamation-triangle text-warning me-2"></i>
              Confirmer la suppression
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <p>Êtes-vous sûr de vouloir supprimer l'artiste <strong>{{ artisteToDelete?.nom }}</strong> ?</p>
            <p class="text-muted small">Cette action est irréversible.</p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              Annuler
            </button>
            <button 
              type="button" 
              class="btn btn-danger" 
              @click="deleteArtiste"
              :disabled="deleting"
            >
              <i class="fas fa-trash me-2" v-if="!deleting"></i>
              <span v-if="deleting">Suppression...</span>
              <span v-else>Supprimer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useArtistesStore } from '../stores/artistes'
import { useConcertsStore } from '../stores/concerts'

export default {
  name: 'ArtistesList',
  setup() {
    const artistesStore = useArtistesStore()
    const concertsStore = useConcertsStore()

    // Variables réactives
    const selectedGenre = ref('')
    const selectedArtiste = ref(null)
    const artisteToDelete = ref(null)
    const deleting = ref(false)

    // Charger les données au montage
    onMounted(async () => {
      await Promise.all([
        artistesStore.fetchArtistes(),
        concertsStore.fetchConcerts()
      ])
    })

    // Computed properties
    const loading = computed(() => artistesStore.loading)
    const error = computed(() => artistesStore.error)
    const filteredArtistes = computed(() => artistesStore.filteredArtistes)
    const filteredArtistesCount = computed(() => artistesStore.filteredArtistesCount)
    const uniqueGenres = computed(() => artistesStore.uniqueGenres)

    // Vérifier s'il y a des filtres actifs
    const hasActiveFilters = computed(() => {
      return selectedGenre.value
    })

    // Statistiques
    const totalMembres = computed(() => {
      return filteredArtistes.value.reduce((total, artiste) => 
        total + (artiste.membres || 0), 0
      )
    })

    const totalAlbums = computed(() => {
      return filteredArtistes.value.reduce((total, artiste) => 
        total + (artiste.albumsCount || 0), 0
      )
    })

    // Méthodes
    const applyGenreFilter = () => {
      artistesStore.setGenreFilter(selectedGenre.value)
    }

    const clearFilters = () => {
      selectedGenre.value = ''
      artistesStore.clearGenreFilter()
    }

    const refreshData = async () => {
      await artistesStore.fetchArtistes()
    }

    const clearError = () => {
      artistesStore.clearError()
    }

    const truncateText = (text, maxLength) => {
      if (text.length <= maxLength) return text
      return text.substring(0, maxLength) + '...'
    }

    const getConcertsCount = (artisteId) => {
      return concertsStore.concerts.filter(concert => 
        concert.artistesIds && concert.artistesIds.includes(artisteId)
      ).length
    }

    const showArtisteDetails = (artiste) => {
      selectedArtiste.value = artiste
      // eslint-disable-next-line no-undef
      const modal = new bootstrap.Modal(document.getElementById('artisteDetailsModal'))
      modal.show()
    }

    const confirmDelete = (artiste) => {
      artisteToDelete.value = artiste
      // eslint-disable-next-line no-undef
      const modal = new bootstrap.Modal(document.getElementById('deleteModal'))
      modal.show()
    }

    const deleteArtiste = async () => {
      if (!artisteToDelete.value) return
      
      deleting.value = true
      try {
        await artistesStore.deleteArtiste(artisteToDelete.value.id)
        // eslint-disable-next-line no-undef
        const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'))
        modal.hide()
        artisteToDelete.value = null
      } catch (error) {
        console.error('Erreur lors de la suppression:', error)
      } finally {
        deleting.value = false
      }
    }

    return {
      // État
      loading,
      error,
      selectedGenre,
      selectedArtiste,
      artisteToDelete,
      deleting,
      
      // Computed
      filteredArtistes,
      filteredArtistesCount,
      uniqueGenres,
      hasActiveFilters,
      totalMembres,
      totalAlbums,
      
      // Méthodes
      applyGenreFilter,
      clearFilters,
      refreshData,
      clearError,
      truncateText,
      getConcertsCount,
      showArtisteDetails,
      confirmDelete,
      deleteArtiste
    }
  }
}
</script>

<style scoped>
.card {
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1) !important;
}

.btn-group .btn {
  border-radius: 0.375rem;
}

.btn-group .btn:not(:last-child) {
  margin-right: 0.25rem;
}

.badge {
  font-size: 0.75em;
}

/* Styles pour les cartes de statistiques */
.stats-card {
  border: none;
  border-radius: 15px;
  overflow: hidden;
  transition: all 0.3s ease-in-out;
  position: relative;
  color: white;
}

.stats-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
}

.stats-card-success {
  background: var(--violet-light);
  color: white;
}

.stats-card-primary {
  background: var(--violet-primary);
  color: white;
}

.stats-card-warning {
  background: var(--violet-lighter);
  color: white;
}

.stats-card-info {
  background: var(--violet-lightest);
  color: white;
}

.stats-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.1) 100%);
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
}

.stats-card:hover::before {
  opacity: 1;
}

.stats-card .fas {
  transition: all 0.3s ease-in-out;
}

.stats-card:hover .fas {
  transform: scale(1.1);
}

</style>
