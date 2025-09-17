<!--
  Vue de formulaire pour créer/modifier un concert
  Auteur: Mohamed Maliji
  
  Cette vue permet de créer un nouveau concert ou de modifier un concert existant
  avec sélection multiple d'artistes et validation des données
-->

<template>
  <div class="concert-form">
    <!-- En-tête -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 class="h2 mb-1">
          <i class="fas fa-calendar-plus text-primary me-2"></i>
          {{ isEditing ? 'Modifier le Concert' : 'Nouveau Concert' }}
        </h1>
        <p class="text-muted mb-0">
          {{ isEditing ? 'Modifiez les informations du concert' : 'Créez un nouvel événement musical' }}
        </p>
      </div>
      <router-link to="/concerts" class="btn btn-outline-secondary">
        <i class="fas fa-arrow-left me-2"></i>
        Retour à la liste
      </router-link>
    </div>

    <!-- Messages d'erreur -->
    <div v-if="error" class="alert alert-danger alert-dismissible fade show" role="alert">
      <i class="fas fa-exclamation-triangle me-2"></i>
      {{ error }}
      <button type="button" class="btn-close" @click="clearError"></button>
    </div>

    <!-- Messages de succès -->
    <div v-if="successMessage" class="alert alert-success alert-dismissible fade show" role="alert">
      <i class="fas fa-check-circle me-2"></i>
      {{ successMessage }}
      <button type="button" class="btn-close" @click="successMessage = ''"></button>
    </div>

    <!-- Formulaire -->
    <div class="row">
      <div class="col-lg-8">
        <div class="card">
          <div class="card-header">
            <h5 class="card-title mb-0">
              <i class="fas fa-info-circle me-2"></i>
              Informations du concert
            </h5>
          </div>
          <div class="card-body">
            <form @submit.prevent="submitForm">
              <div class="row">
                <!-- Nom du concert -->
                <div class="col-md-6 mb-3">
                  <label for="nom" class="form-label">
                    <i class="fas fa-music me-1"></i>
                    Nom du concert *
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    id="nom"
                    v-model="form.nom"
                    :class="{ 'is-invalid': errors.nom }"
                    placeholder="Ex: Festival Rock Summer"
                    required
                  >
                  <div v-if="errors.nom" class="invalid-feedback">
                    {{ errors.nom }}
                  </div>
                </div>

                <!-- Date du concert -->
                <div class="col-md-6 mb-3">
                  <label for="date" class="form-label">
                    <i class="fas fa-calendar me-1"></i>
                    Date et heure *
                  </label>
                  <input
                    type="datetime-local"
                    class="form-control"
                    id="date"
                    v-model="form.date"
                    :class="{ 'is-invalid': errors.date }"
                    required
                  >
                  <div v-if="errors.date" class="invalid-feedback">
                    {{ errors.date }}
                  </div>
                </div>

                <!-- Lieu -->
                <div class="col-md-6 mb-3">
                  <label for="lieu" class="form-label">
                    <i class="fas fa-map-marker-alt me-1"></i>
                    Lieu *
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    id="lieu"
                    v-model="form.lieu"
                    :class="{ 'is-invalid': errors.lieu }"
                    placeholder="Ex: Stade Olympique"
                    required
                  >
                  <div v-if="errors.lieu" class="invalid-feedback">
                    {{ errors.lieu }}
                  </div>
                </div>

                <!-- Style musical -->
                <div class="col-md-6 mb-3">
                  <label for="style" class="form-label">
                    <i class="fas fa-tag me-1"></i>
                    Style musical *
                  </label>
                  <select
                    class="form-select"
                    id="style"
                    v-model="form.style"
                    :class="{ 'is-invalid': errors.style }"
                    required
                  >
                    <option value="">Sélectionnez un style</option>
                    <option value="Rock">Rock</option>
                    <option value="Jazz">Jazz</option>
                    <option value="Electro">Electro</option>
                    <option value="Pop">Pop</option>
                    <option value="Classique">Classique</option>
                    <option value="Rap">Rap</option>
                    <option value="Reggae">Reggae</option>
                    <option value="Country">Country</option>
                  </select>
                  <div v-if="errors.style" class="invalid-feedback">
                    {{ errors.style }}
                  </div>
                </div>

                <!-- Prix -->
                <div class="col-md-6 mb-3">
                  <label for="prix" class="form-label">
                    <i class="fas fa-euro-sign me-1"></i>
                    Prix d'entrée (€) *
                  </label>
                  <input
                    type="number"
                    class="form-control"
                    id="prix"
                    v-model.number="form.prix"
                    :class="{ 'is-invalid': errors.prix }"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  >
                  <div v-if="errors.prix" class="invalid-feedback">
                    {{ errors.prix }}
                  </div>
                </div>

                <!-- Capacité -->
                <div class="col-md-6 mb-3">
                  <label for="capacite" class="form-label">
                    <i class="fas fa-users me-1"></i>
                    Capacité (optionnel)
                  </label>
                  <input
                    type="number"
                    class="form-control"
                    id="capacite"
                    v-model.number="form.capacite"
                    placeholder="Nombre de places"
                    min="1"
                  >
                </div>

                <!-- Statut -->
                <div class="col-md-6 mb-3">
                  <label for="statut" class="form-label">
                    <i class="fas fa-info-circle me-1"></i>
                    Statut
                  </label>
                  <select class="form-select" id="statut" v-model="form.statut">
                    <option value="planifie">Planifié</option>
                    <option value="annule">Annulé</option>
                    <option value="reporte">Reporté</option>
                    <option value="termine">Terminé</option>
                  </select>
                </div>

                <!-- Description -->
                <div class="col-12 mb-3">
                  <label for="description" class="form-label">
                    <i class="fas fa-align-left me-1"></i>
                    Description
                  </label>
                  <textarea
                    class="form-control"
                    id="description"
                    v-model="form.description"
                    rows="3"
                    placeholder="Description de l'événement..."
                  ></textarea>
                </div>
              </div>

              <!-- Boutons d'action -->
              <div class="d-flex justify-content-between">
                <router-link to="/concerts" class="btn btn-secondary">
                  <i class="fas fa-times me-2"></i>
                  Annuler
                </router-link>
                <button 
                  type="submit" 
                  class="btn btn-violet"
                  :disabled="loading || !isFormValid"
                >
                  <i class="fas fa-save me-2" v-if="!loading"></i>
                  <span v-if="loading">Enregistrement...</span>
                  <span v-else>{{ isEditing ? 'Mettre à jour' : 'Créer le concert' }}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Panneau latéral - Sélection des artistes -->
      <div class="col-lg-4">
        <div class="card">
          <div class="card-header">
            <h5 class="card-title mb-0">
              <i class="fas fa-users me-2"></i>
              Artistes programmés
            </h5>
          </div>
          <div class="card-body">
            <!-- Filtre par genre pour les artistes -->
            <div class="mb-3">
              <label for="artisteGenreFilter" class="form-label small">
                Filtrer par genre
              </label>
              <select 
                class="form-select form-select-sm" 
                id="artisteGenreFilter"
                v-model="artisteGenreFilter"
              >
                <option value="">Tous les genres</option>
                <option v-for="genre in uniqueGenres" :key="genre" :value="genre">
                  {{ genre }}
                </option>
              </select>
            </div>

            <!-- Liste des artistes disponibles -->
            <div class="mb-3">
              <h6 class="small text-muted mb-2">Artistes disponibles</h6>
              <div class="list-group list-group-flush" style="max-height: 300px; overflow-y: auto;">
                <div 
                  v-for="artiste in filteredArtistes" 
                  :key="artiste.id"
                  class="list-group-item list-group-item-action d-flex justify-content-between align-items-center p-2"
                  :class="{ 'active': isArtisteSelected(artiste.id) }"
                  @click="toggleArtiste(artiste)"
                >
                  <div>
                    <div class="fw-bold small">{{ artiste.nom }}</div>
                    <div class="text-muted small">{{ artiste.genre }}</div>
                  </div>
                  <i 
                    class="fas"
                    :class="isArtisteSelected(artiste.id) ? 'fa-check-circle text-success' : 'fa-plus-circle text-muted'"
                  ></i>
                </div>
              </div>
            </div>

            <!-- Artistes sélectionnés -->
            <div v-if="selectedArtistes.length > 0">
              <h6 class="small text-muted mb-2">Artistes sélectionnés ({{ selectedArtistes.length }})</h6>
              <div class="list-group list-group-flush">
                <div 
                  v-for="artiste in selectedArtistes" 
                  :key="artiste.id"
                  class="list-group-item d-flex justify-content-between align-items-center p-2"
                >
                  <div>
                    <div class="fw-bold small">{{ artiste.nom }}</div>
                    <div class="text-muted small">{{ artiste.genre }}</div>
                  </div>
                  <button 
                    class="btn btn-sm btn-outline-danger"
                    @click="removeArtiste(artiste.id)"
                    title="Retirer"
                  >
                    <i class="fas fa-times"></i>
                  </button>
                </div>
              </div>
            </div>

            <!-- Bouton pour vider la sélection -->
            <div v-if="selectedArtistes.length > 0" class="mt-3">
              <button 
                class="btn btn-outline-secondary btn-sm w-100"
                @click="clearSelectedArtistes"
              >
                <i class="fas fa-trash me-2"></i>
                Vider la sélection
              </button>
            </div>
          </div>
        </div>

        <!-- Aperçu du concert -->
        <div class="card mt-3">
          <div class="card-header">
            <h6 class="card-title mb-0">
              <i class="fas fa-eye me-2"></i>
              Aperçu
            </h6>
          </div>
          <div class="card-body">
            <div v-if="form.nom" class="mb-2">
              <strong>{{ form.nom }}</strong>
            </div>
            <div v-if="form.date" class="mb-2">
              <i class="fas fa-calendar text-muted me-1"></i>
              {{ formatPreviewDate(form.date) }}
            </div>
            <div v-if="form.lieu" class="mb-2">
              <i class="fas fa-map-marker-alt text-muted me-1"></i>
              {{ form.lieu }}
            </div>
            <div v-if="form.style" class="mb-2">
              <i class="fas fa-music text-muted me-1"></i>
              <span class="badge bg-secondary">{{ form.style }}</span>
            </div>
            <div v-if="form.prix" class="mb-2">
              <i class="fas fa-euro-sign text-muted me-1"></i>
              <strong class="text-success">{{ form.prix }}€</strong>
            </div>
            <div v-if="selectedArtistes.length > 0" class="mb-2">
              <i class="fas fa-users text-muted me-1"></i>
              {{ selectedArtistes.length }} artiste(s)
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useConcertsStore } from '../stores/concerts'
import { useArtistesStore } from '../stores/artistes'

export default {
  name: 'ConcertForm',
  props: {
    id: {
      type: String,
      default: null
    }
  },
  setup(props) {
    const router = useRouter()
    const concertsStore = useConcertsStore()
    const artistesStore = useArtistesStore()

    // Variables réactives
    const loading = ref(false)
    const error = ref('')
    const successMessage = ref('')
    const artisteGenreFilter = ref('')

    // Formulaire
    const form = ref({
      nom: '',
      date: '',
      lieu: '',
      style: '',
      prix: null,
      capacite: null,
      statut: 'planifie',
      description: '',
      artistesIds: []
    })

    // Validation
    const errors = ref({})

    // Charger les artistes au montage
    onMounted(async () => {
      await artistesStore.fetchArtistes()
      
      // Si on est en mode édition, charger le concert
      if (props.id) {
        await loadConcert()
      }
    })

    // Computed properties
    const isEditing = computed(() => !!props.id)
    const artistes = computed(() => artistesStore.artistes)
    const uniqueGenres = computed(() => artistesStore.uniqueGenres)

    // Artistes filtrés par genre
    const filteredArtistes = computed(() => {
      if (!artisteGenreFilter.value) {
        return artistes.value
      }
      return artistes.value.filter(artiste => 
        artiste.genre === artisteGenreFilter.value
      )
    })

    // Artistes sélectionnés
    const selectedArtistes = computed(() => {
      return artistes.value.filter(artiste => 
        form.value.artistesIds.includes(artiste.id)
      )
    })

    // Validation du formulaire
    const isFormValid = computed(() => {
      return form.value.nom && 
             form.value.date && 
             form.value.lieu && 
             form.value.style && 
             form.value.prix !== null
    })

    // Méthodes
    const loadConcert = async () => {
      try {
        loading.value = true
        const concert = await concertsStore.fetchConcertById(props.id)
        
        // Remplir le formulaire avec les données du concert
        form.value = {
          nom: concert.nom,
          date: formatDateForInput(concert.date),
          lieu: concert.lieu,
          style: concert.style,
          prix: concert.prix,
          capacite: concert.capacite,
          statut: concert.statut,
          description: concert.description || '',
          artistesIds: concert.artistesIds || []
        }
      } catch (err) {
        error.value = 'Erreur lors du chargement du concert'
        console.error('Erreur loadConcert:', err)
      } finally {
        loading.value = false
      }
    }

    const formatDateForInput = (dateString) => {
      const date = new Date(dateString)
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      
      return `${year}-${month}-${day}T${hours}:${minutes}`
    }

    const formatPreviewDate = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    const validateForm = () => {
      errors.value = {}

      if (!form.value.nom.trim()) {
        errors.value.nom = 'Le nom du concert est obligatoire'
      }

      if (!form.value.date) {
        errors.value.date = 'La date est obligatoire'
      } else {
        const selectedDate = new Date(form.value.date)
        const now = new Date()
        if (selectedDate < now) {
          errors.value.date = 'La date ne peut pas être dans le passé'
        }
      }

      if (!form.value.lieu.trim()) {
        errors.value.lieu = 'Le lieu est obligatoire'
      }

      if (!form.value.style) {
        errors.value.style = 'Le style musical est obligatoire'
      }

      if (form.value.prix === null || form.value.prix < 0) {
        errors.value.prix = 'Le prix doit être un nombre positif'
      }

      return Object.keys(errors.value).length === 0
    }

    const submitForm = async () => {
      if (!validateForm()) {
        return
      }

      loading.value = true
      error.value = ''

      try {
        const concertData = {
          ...form.value,
          date: new Date(form.value.date).toISOString()
        }

        if (isEditing.value) {
          await concertsStore.updateConcert(props.id, concertData)
          successMessage.value = 'Concert mis à jour avec succès'
        } else {
          await concertsStore.createConcert(concertData)
          successMessage.value = 'Concert créé avec succès'
        }

        // Rediriger vers la liste après un délai
        setTimeout(() => {
          router.push('/concerts')
        }, 2000)

      } catch (err) {
        error.value = isEditing.value ? 
          'Erreur lors de la mise à jour du concert' : 
          'Erreur lors de la création du concert'
        console.error('Erreur submitForm:', err)
      } finally {
        loading.value = false
      }
    }

    const toggleArtiste = (artiste) => {
      const index = form.value.artistesIds.indexOf(artiste.id)
      if (index > -1) {
        form.value.artistesIds.splice(index, 1)
      } else {
        form.value.artistesIds.push(artiste.id)
      }
    }

    const isArtisteSelected = (artisteId) => {
      return form.value.artistesIds.includes(artisteId)
    }

    const removeArtiste = (artisteId) => {
      const index = form.value.artistesIds.indexOf(artisteId)
      if (index > -1) {
        form.value.artistesIds.splice(index, 1)
      }
    }

    const clearSelectedArtistes = () => {
      form.value.artistesIds = []
    }

    const clearError = () => {
      error.value = ''
    }

    return {
      // État
      loading,
      error,
      successMessage,
      form,
      errors,
      artisteGenreFilter,
      
      // Computed
      isEditing,
      artistes,
      uniqueGenres,
      filteredArtistes,
      selectedArtistes,
      isFormValid,
      
      // Méthodes
      submitForm,
      toggleArtiste,
      isArtisteSelected,
      removeArtiste,
      clearSelectedArtistes,
      clearError,
      formatPreviewDate
    }
  }
}
</script>

<style scoped>
.list-group-item {
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.list-group-item:hover {
  background-color: #f8f9fa;
}

.list-group-item.active {
  background-color: #0d6efd;
  border-color: #0d6efd;
}

.form-control:focus,
.form-select:focus {
  border-color: #86b7fe;
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
}

.card {
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
