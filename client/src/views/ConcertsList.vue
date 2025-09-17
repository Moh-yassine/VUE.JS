<!--
  Vue de liste des concerts
  Auteur: Mohamed Maliji
  
  Cette vue affiche tous les concerts avec filtres et actions CRUD
-->

<template>
  <div class="concerts-list">
    <!-- En-tête avec titre et bouton d'ajout -->
    <div class="text-center mb-4">
      <h1 class="h2 mb-3">
        <i class="fas fa-calendar-alt text-primary me-2"></i>
        Liste des Concerts
      </h1>
      <p class="text-muted mb-4">
        Gérez tous vos événements musicaux
      </p>
      <router-link to="/concerts/new" class="btn btn-violet btn-lg">
        <i class="fas fa-plus me-2"></i>
        Nouveau Concert
      </router-link>
    </div>

    <!-- Filtres -->
    <div class="card mb-4">
      <div class="card-body">
        <div class="row g-3">
          <div class="col-md-4">
            <label for="styleFilter" class="form-label">
              <i class="fas fa-filter me-1"></i>
              Filtrer par style
            </label>
            <select 
              id="styleFilter" 
              class="form-select" 
              v-model="selectedStyle"
              @change="applyStyleFilter"
            >
              <option value="">Tous les styles</option>
              <option v-for="style in uniqueStyles" :key="style" :value="style">
                {{ style }}
              </option>
            </select>
          </div>
          <div class="col-md-4">
            <label for="artisteFilter" class="form-label">
              <i class="fas fa-user me-1"></i>
              Filtrer par artiste
            </label>
            <select 
              id="artisteFilter" 
              class="form-select" 
              v-model="selectedArtiste"
              @change="applyArtisteFilter"
            >
              <option value="">Tous les artistes</option>
              <option v-for="artiste in artistes" :key="artiste.id" :value="artiste.id">
                {{ artiste.nom }}
              </option>
            </select>
          </div>
          <div class="col-md-4 d-flex align-items-end">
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
            <i class="fas fa-calendar-check display-6 mb-3"></i>
            <h4 class="mb-2">{{ filteredConcertsCount }}</h4>
            <small>Concerts affichés</small>
          </div>
        </div>
      </div>
      <div class="col-lg-3 col-md-6 mb-3">
        <div class="card stats-card stats-card-primary">
          <div class="card-body text-center py-4">
            <i class="fas fa-calendar-day display-6 mb-3"></i>
            <h4 class="mb-2">{{ concertsAujourdhui }}</h4>
            <small>Aujourd'hui</small>
          </div>
        </div>
      </div>
      <div class="col-lg-3 col-md-6 mb-3">
        <div class="card stats-card stats-card-primary">
          <div class="card-body text-center py-4">
            <i class="fas fa-calendar-week display-6 mb-3"></i>
            <h4 class="mb-2">{{ concertsCetteSemaine }}</h4>
            <small>Cette semaine</small>
          </div>
        </div>
      </div>
      <div class="col-lg-3 col-md-6 mb-3">
        <div class="card stats-card stats-card-primary">
          <div class="card-body text-center py-4">
            <i class="fas fa-calendar-month display-6 mb-3"></i>
            <h4 class="mb-2">{{ concertsCeMois }}</h4>
            <small>Ce mois</small>
          </div>
        </div>
      </div>
    </div>

    <!-- Liste des concerts -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
      <p class="mt-3 text-muted">Chargement des concerts...</p>
    </div>

    <div v-else-if="filteredConcerts.length === 0" class="text-center py-5">
      <i class="fas fa-calendar-times text-muted display-1 mb-3"></i>
      <h3 class="text-muted">Aucun concert trouvé</h3>
      <p class="text-muted">
        {{ hasActiveFilters ? 'Essayez de modifier vos filtres.' : 'Commencez par créer votre premier concert.' }}
      </p>
      <router-link v-if="!hasActiveFilters" to="/concerts/new" class="btn btn-violet">
        <i class="fas fa-plus me-2"></i>
        Créer un concert
      </router-link>
    </div>

    <div v-else class="row">
      <div class="col-lg-6 col-xl-4 mb-4" v-for="concert in filteredConcerts" :key="concert.id">
        <div class="card h-100 shadow-sm">
          <div class="card-header bg-light">
            <div class="d-flex justify-content-between align-items-center">
              <h6 class="card-title mb-0 text-primary">{{ concert.nom }}</h6>
              <span class="badge" :class="getStatusBadgeClass(concert.statut)">
                {{ getStatusText(concert.statut) }}
              </span>
            </div>
          </div>
          <div class="card-body">
            <div class="mb-3">
              <i class="fas fa-calendar text-muted me-2"></i>
              <strong>{{ formatDate(concert.date) }}</strong>
            </div>
            <div class="mb-3">
              <i class="fas fa-map-marker-alt text-muted me-2"></i>
              {{ concert.lieu }}
            </div>
            <div class="mb-3">
              <i class="fas fa-music text-muted me-2"></i>
              <span class="badge bg-secondary">{{ concert.style }}</span>
            </div>
            <div class="mb-3">
              <i class="fas fa-euro-sign text-muted me-2"></i>
              <strong class="text-success">{{ concert.prix }}€</strong>
            </div>
            <div v-if="concert.description" class="mb-3">
              <p class="card-text text-muted small">
                {{ truncateText(concert.description, 100) }}
              </p>
            </div>
            <div class="mb-3">
              <i class="fas fa-users text-muted me-2"></i>
              <small class="text-muted">
                {{ concert.artistesIds ? concert.artistesIds.length : 0 }} artiste(s)
              </small>
            </div>
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <i class="fas fa-clock text-muted me-1"></i>
                <small class="text-muted">
                  {{ getDaysUntilConcert(concert.date) }} jours
                </small>
              </div>
              <div class="btn-group btn-group-sm">
                <router-link 
                  :to="`/concerts/${concert.id}/edit`" 
                  class="btn btn-outline-violet"
                  title="Modifier"
                >
                  <i class="fas fa-edit"></i>
                </router-link>
                <button 
                  class="btn btn-outline-danger" 
                  @click="confirmDelete(concert)"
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
            <p>Êtes-vous sûr de vouloir supprimer le concert <strong>{{ concertToDelete?.nom }}</strong> ?</p>
            <p class="text-muted small">Cette action est irréversible.</p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              Annuler
            </button>
            <button 
              type="button" 
              class="btn btn-danger" 
              @click="deleteConcert"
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
import { useConcertsStore } from '../stores/concerts'
import { useArtistesStore } from '../stores/artistes'

export default {
  name: 'ConcertsList',
  setup() {
    const concertsStore = useConcertsStore()
    const artistesStore = useArtistesStore()

    // Variables réactives pour les filtres
    const selectedStyle = ref('')
    const selectedArtiste = ref('')
    const concertToDelete = ref(null)
    const deleting = ref(false)

    // Charger les données au montage
    onMounted(async () => {
      await Promise.all([
        concertsStore.fetchConcerts(),
        artistesStore.fetchArtistes()
      ])
    })

    // Computed properties
    const loading = computed(() => concertsStore.loading)
    const error = computed(() => concertsStore.error)
    const filteredConcerts = computed(() => concertsStore.filteredConcerts)
    const filteredConcertsCount = computed(() => concertsStore.filteredConcertsCount)
    const uniqueStyles = computed(() => concertsStore.uniqueStyles)
    const artistes = computed(() => artistesStore.artistes)

    // Vérifier s'il y a des filtres actifs
    const hasActiveFilters = computed(() => {
      return selectedStyle.value || selectedArtiste.value
    })

    // Statistiques temporelles
    const concertsAujourdhui = computed(() => {
      const today = new Date().toDateString()
      return filteredConcerts.value.filter(concert => 
        new Date(concert.date).toDateString() === today
      ).length
    })

    const concertsCetteSemaine = computed(() => {
      const now = new Date()
      const weekStart = new Date(now.setDate(now.getDate() - now.getDay()))
      const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000)
      
      return filteredConcerts.value.filter(concert => {
        const concertDate = new Date(concert.date)
        return concertDate >= weekStart && concertDate < weekEnd
      }).length
    })

    const concertsCeMois = computed(() => {
      const now = new Date()
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
      const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1)
      
      return filteredConcerts.value.filter(concert => {
        const concertDate = new Date(concert.date)
        return concertDate >= monthStart && concertDate < monthEnd
      }).length
    })

    // Méthodes
    const applyStyleFilter = () => {
      concertsStore.setStyleFilter(selectedStyle.value)
    }

    const applyArtisteFilter = () => {
      concertsStore.setArtisteFilter(selectedArtiste.value)
    }

    const clearFilters = () => {
      selectedStyle.value = ''
      selectedArtiste.value = ''
      concertsStore.clearFilters()
    }

    const refreshData = async () => {
      await concertsStore.fetchConcerts()
    }

    const clearError = () => {
      concertsStore.clearError()
    }

    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    const getDaysUntilConcert = (concertDate) => {
      return concertsStore.getDaysUntilConcert(concertDate)
    }

    const truncateText = (text, maxLength) => {
      if (text.length <= maxLength) return text
      return text.substring(0, maxLength) + '...'
    }

    const getStatusBadgeClass = (status) => {
      const classes = {
        'planifie': 'bg-primary',
        'annule': 'bg-danger',
        'reporte': 'bg-warning',
        'termine': 'bg-success'
      }
      return classes[status] || 'bg-secondary'
    }

    const getStatusText = (status) => {
      const texts = {
        'planifie': 'Planifié',
        'annule': 'Annulé',
        'reporte': 'Reporté',
        'termine': 'Terminé'
      }
      return texts[status] || status
    }

    const confirmDelete = (concert) => {
      concertToDelete.value = concert
      // Utiliser Bootstrap modal
      // eslint-disable-next-line no-undef
      const modal = new bootstrap.Modal(document.getElementById('deleteModal'))
      modal.show()
    }

    const deleteConcert = async () => {
      if (!concertToDelete.value) return
      
      deleting.value = true
      try {
        await concertsStore.deleteConcert(concertToDelete.value.id)
        // Fermer le modal
        // eslint-disable-next-line no-undef
        const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'))
        modal.hide()
        concertToDelete.value = null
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
      selectedStyle,
      selectedArtiste,
      concertToDelete,
      deleting,
      
      // Computed
      filteredConcerts,
      filteredConcertsCount,
      uniqueStyles,
      artistes,
      hasActiveFilters,
      concertsAujourdhui,
      concertsCetteSemaine,
      concertsCeMois,
      
      // Méthodes
      applyStyleFilter,
      applyArtisteFilter,
      clearFilters,
      refreshData,
      clearError,
      formatDate,
      getDaysUntilConcert,
      truncateText,
      getStatusBadgeClass,
      getStatusText,
      confirmDelete,
      deleteConcert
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
}

.stats-card-primary {
  background: var(--violet-primary);
}

.stats-card-warning {
  background: var(--violet-lighter);
}

.stats-card-info {
  background: var(--violet-lightest);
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
