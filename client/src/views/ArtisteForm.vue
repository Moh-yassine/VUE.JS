<!--
  Vue de formulaire pour créer/modifier un artiste
  Auteur: Mohamed Maliji
  
  Cette vue permet de créer un nouvel artiste ou de modifier un artiste existant
  avec validation des données
-->

<template>
  <div class="artiste-form">
    <!-- En-tête -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 class="h2 mb-1">
          <i class="fas fa-user-plus text-success me-2"></i>
          {{ isEditing ? 'Modifier l\'Artiste' : 'Nouvel Artiste' }}
        </h1>
        <p class="text-muted mb-0">
          {{ isEditing ? 'Modifiez les informations de l\'artiste' : 'Enregistrez un nouvel artiste ou groupe' }}
        </p>
      </div>
      <router-link to="/artistes" class="btn btn-outline-secondary">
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
              Informations de l'artiste
            </h5>
          </div>
          <div class="card-body">
            <form @submit.prevent="submitForm">
              <div class="row">
                <!-- Nom de l'artiste -->
                <div class="col-md-6 mb-3">
                  <label for="nom" class="form-label">
                    <i class="fas fa-music me-1"></i>
                    Nom de l'artiste/groupe *
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    id="nom"
                    v-model="form.nom"
                    :class="{ 'is-invalid': errors.nom }"
                    placeholder="Ex: Les Rockers Fous"
                    required
                  >
                  <div v-if="errors.nom" class="invalid-feedback">
                    {{ errors.nom }}
                  </div>
                </div>

                <!-- Genre musical -->
                <div class="col-md-6 mb-3">
                  <label for="genre" class="form-label">
                    <i class="fas fa-tag me-1"></i>
                    Genre musical *
                  </label>
                  <select
                    class="form-select"
                    id="genre"
                    v-model="form.genre"
                    :class="{ 'is-invalid': errors.genre }"
                    required
                  >
                    <option value="">Sélectionnez un genre</option>
                    <option value="Rock">Rock</option>
                    <option value="Jazz">Jazz</option>
                    <option value="Electro">Electro</option>
                    <option value="Pop">Pop</option>
                    <option value="Classique">Classique</option>
                    <option value="Rap">Rap</option>
                    <option value="Reggae">Reggae</option>
                    <option value="Country">Country</option>
                  </select>
                  <div v-if="errors.genre" class="invalid-feedback">
                    {{ errors.genre }}
                  </div>
                </div>

                <!-- Origine -->
                <div class="col-md-6 mb-3">
                  <label for="origine" class="form-label">
                    <i class="fas fa-map-marker-alt me-1"></i>
                    Origine
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    id="origine"
                    v-model="form.origine"
                    placeholder="Ex: Paris, France"
                  >
                </div>

                <!-- Nombre de membres -->
                <div class="col-md-6 mb-3">
                  <label for="membres" class="form-label">
                    <i class="fas fa-user-friends me-1"></i>
                    Nombre de membres
                  </label>
                  <input
                    type="number"
                    class="form-control"
                    id="membres"
                    v-model.number="form.membres"
                    placeholder="Ex: 4"
                    min="1"
                  >
                </div>

                <!-- Nombre d'albums -->
                <div class="col-md-6 mb-3">
                  <label for="albumsCount" class="form-label">
                    <i class="fas fa-compact-disc me-1"></i>
                    Nombre d'albums
                  </label>
                  <input
                    type="number"
                    class="form-control"
                    id="albumsCount"
                    v-model.number="form.albumsCount"
                    placeholder="Ex: 3"
                    min="0"
                  >
                </div>

                <!-- Site web -->
                <div class="col-md-6 mb-3">
                  <label for="siteWeb" class="form-label">
                    <i class="fas fa-globe me-1"></i>
                    Site web
                  </label>
                  <input
                    type="url"
                    class="form-control"
                    id="siteWeb"
                    v-model="form.siteWeb"
                    placeholder="https://www.exemple.com"
                  >
                </div>

                <!-- Image -->
                <div class="col-md-6 mb-3">
                  <label for="image" class="form-label">
                    <i class="fas fa-image me-1"></i>
                    Nom du fichier image
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    id="image"
                    v-model="form.image"
                    placeholder="artiste.jpg"
                  >
                </div>

                <!-- Biographie -->
                <div class="col-12 mb-3">
                  <label for="biographie" class="form-label">
                    <i class="fas fa-align-left me-1"></i>
                    Biographie *
                  </label>
                  <textarea
                    class="form-control"
                    id="biographie"
                    v-model="form.biographie"
                    :class="{ 'is-invalid': errors.biographie }"
                    rows="4"
                    placeholder="Description de l'artiste, son style, son histoire..."
                    required
                  ></textarea>
                  <div v-if="errors.biographie" class="invalid-feedback">
                    {{ errors.biographie }}
                  </div>
                </div>
              </div>

              <!-- Boutons d'action -->
              <div class="d-flex justify-content-between">
                <router-link to="/artistes" class="btn btn-secondary">
                  <i class="fas fa-times me-2"></i>
                  Annuler
                </router-link>
                <button 
                  type="submit" 
                  class="btn btn-success"
                  :disabled="loading || !isFormValid"
                >
                  <i class="fas fa-save me-2" v-if="!loading"></i>
                  <span v-if="loading">Enregistrement...</span>
                  <span v-else>{{ isEditing ? 'Mettre à jour' : 'Créer l\'artiste' }}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Panneau latéral - Aperçu -->
      <div class="col-lg-4">
        <div class="card">
          <div class="card-header">
            <h6 class="card-title mb-0">
              <i class="fas fa-eye me-2"></i>
              Aperçu
            </h6>
          </div>
          <div class="card-body">
            <!-- Image de l'artiste -->
            <div class="text-center mb-3">
              <div class="bg-light rounded-circle d-inline-flex align-items-center justify-content-center" 
                   style="width: 100px; height: 100px;">
                <i class="fas fa-user text-muted display-5"></i>
              </div>
            </div>

            <!-- Informations -->
            <div v-if="form.nom" class="mb-3">
              <h6 class="text-success">{{ form.nom }}</h6>
            </div>
            
            <div v-if="form.genre" class="mb-3">
              <i class="fas fa-music text-muted me-2"></i>
              <span class="badge bg-secondary">{{ form.genre }}</span>
            </div>

            <div v-if="form.origine" class="mb-3">
              <i class="fas fa-map-marker-alt text-muted me-2"></i>
              {{ form.origine }}
            </div>

            <div v-if="form.membres" class="mb-3">
              <i class="fas fa-user-friends text-muted me-2"></i>
              {{ form.membres }} membre(s)
            </div>

            <div v-if="form.albumsCount" class="mb-3">
              <i class="fas fa-compact-disc text-muted me-2"></i>
              {{ form.albumsCount }} album(s)
            </div>

            <div v-if="form.siteWeb" class="mb-3">
              <i class="fas fa-globe text-muted me-2"></i>
              <a :href="form.siteWeb" target="_blank" class="text-decoration-none">
                Site web
              </a>
            </div>

            <div v-if="form.biographie" class="mb-3">
              <h6 class="small">Biographie</h6>
              <p class="text-muted small">
                {{ truncateText(form.biographie, 150) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Statistiques des concerts -->
        <div class="card mt-3" v-if="isEditing && concertsCount > 0">
          <div class="card-header">
            <h6 class="card-title mb-0">
              <i class="fas fa-calendar me-2"></i>
              Concerts programmés
            </h6>
          </div>
          <div class="card-body">
            <div class="text-center">
              <h4 class="text-primary">{{ concertsCount }}</h4>
              <p class="text-muted mb-0">Concert(s) programmé(s)</p>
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
import { useArtistesStore } from '../stores/artistes'
import { useConcertsStore } from '../stores/concerts'

export default {
  name: 'ArtisteForm',
  props: {
    id: {
      type: String,
      default: null
    }
  },
  setup(props) {
    const router = useRouter()
    const artistesStore = useArtistesStore()
    const concertsStore = useConcertsStore()

    // Variables réactives
    const loading = ref(false)
    const error = ref('')
    const successMessage = ref('')

    // Formulaire
    const form = ref({
      nom: '',
      genre: '',
      biographie: '',
      origine: '',
      membres: null,
      albumsCount: 0,
      siteWeb: '',
      image: ''
    })

    // Validation
    const errors = ref({})

    // Charger les données au montage
    onMounted(async () => {
      // Si on est en mode édition, charger l'artiste
      if (props.id) {
        await loadArtiste()
      }
    })

    // Computed properties
    const isEditing = computed(() => !!props.id)

    // Validation du formulaire
    const isFormValid = computed(() => {
      return form.value.nom && 
             form.value.genre && 
             form.value.biographie
    })

    // Nombre de concerts pour cet artiste
    const concertsCount = computed(() => {
      if (!props.id) return 0
      return concertsStore.concerts.filter(concert => 
        concert.artistesIds && concert.artistesIds.includes(parseInt(props.id))
      ).length
    })

    // Méthodes
    const loadArtiste = async () => {
      try {
        loading.value = true
        const artiste = await artistesStore.fetchArtisteById(props.id)
        
        // Remplir le formulaire avec les données de l'artiste
        form.value = {
          nom: artiste.nom,
          genre: artiste.genre,
          biographie: artiste.biographie,
          origine: artiste.origine || '',
          membres: artiste.membres || null,
          albumsCount: artiste.albumsCount || 0,
          siteWeb: artiste.siteWeb || '',
          image: artiste.image || ''
        }
      } catch (err) {
        error.value = 'Erreur lors du chargement de l\'artiste'
        console.error('Erreur loadArtiste:', err)
      } finally {
        loading.value = false
      }
    }

    const validateForm = () => {
      errors.value = {}

      if (!form.value.nom.trim()) {
        errors.value.nom = 'Le nom de l\'artiste est obligatoire'
      }

      if (!form.value.genre) {
        errors.value.genre = 'Le genre musical est obligatoire'
      }

      if (!form.value.biographie.trim()) {
        errors.value.biographie = 'La biographie est obligatoire'
      }

      if (form.value.siteWeb && !isValidUrl(form.value.siteWeb)) {
        errors.value.siteWeb = 'L\'URL du site web n\'est pas valide'
      }

      return Object.keys(errors.value).length === 0
    }

    const isValidUrl = (string) => {
      try {
        new URL(string)
        return true
      } catch (_) {
        return false
      }
    }

    const submitForm = async () => {
      if (!validateForm()) {
        return
      }

      loading.value = true
      error.value = ''

      try {
        const artisteData = { ...form.value }

        if (isEditing.value) {
          await artistesStore.updateArtiste(props.id, artisteData)
          successMessage.value = 'Artiste mis à jour avec succès'
        } else {
          await artistesStore.createArtiste(artisteData)
          successMessage.value = 'Artiste créé avec succès'
        }

        // Rediriger vers la liste après un délai
        setTimeout(() => {
          router.push('/artistes')
        }, 2000)

      } catch (err) {
        error.value = isEditing.value ? 
          'Erreur lors de la mise à jour de l\'artiste' : 
          'Erreur lors de la création de l\'artiste'
        console.error('Erreur submitForm:', err)
      } finally {
        loading.value = false
      }
    }

    const truncateText = (text, maxLength) => {
      if (text.length <= maxLength) return text
      return text.substring(0, maxLength) + '...'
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
      
      // Computed
      isEditing,
      isFormValid,
      concertsCount,
      
      // Méthodes
      submitForm,
      truncateText,
      clearError
    }
  }
}
</script>

<style scoped>
.form-control:focus,
.form-select:focus {
  border-color: #198754;
  box-shadow: 0 0 0 0.25rem rgba(25, 135, 84, 0.25);
}

.card {
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.badge {
  font-size: 0.75em;
}
</style>
