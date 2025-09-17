<!--
  Vue d'accueil de l'application de gestion de concerts
  Auteur: Mohamed Maliji
  
  Cette vue présente l'application et permet de naviguer vers les différentes sections
-->

<template>
  <div class="home">

    <!-- Statistiques rapides -->
    <div class="container mb-5 mt-4">
      <div class="row justify-content-center">
        <div class="col-lg-3 col-md-4 mb-4">
          <div class="card h-100 stats-card stats-card-primary">
            <div class="card-body text-center py-4">
              <i class="fas fa-calendar-check display-4 mb-3"></i>
              <h3 class="card-title mb-2">{{ concertsCount }}</h3>
              <p class="card-text mb-0">Concerts programmés</p>
            </div>
          </div>
        </div>
        <div class="col-lg-3 col-md-4 mb-4">
          <div class="card h-100 stats-card stats-card-primary">
            <div class="card-body text-center py-4">
              <i class="fas fa-users display-4 mb-3"></i>
              <h3 class="card-title mb-2">{{ artistesCount }}</h3>
              <p class="card-text mb-0">Artistes enregistrés</p>
            </div>
          </div>
        </div>
        <div class="col-lg-3 col-md-4 mb-4">
          <div class="card h-100 stats-card stats-card-primary">
            <div class="card-body text-center py-4">
              <i class="fas fa-music display-4 mb-3"></i>
              <h3 class="card-title mb-2">{{ stylesCount }}</h3>
              <p class="card-text mb-0">Styles musicaux</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Fonctionnalités principales -->
    <div class="container mb-5">
      <h2 class="text-center mb-4">Fonctionnalités</h2>
      <div class="row justify-content-center">
        <div class="col-lg-5 mb-4">
          <div class="card h-100 text-center">
            <div class="card-body">
              <i class="fas fa-calendar-plus text-primary mb-3" style="font-size: 3rem;"></i>
              <h5 class="card-title">Gestion des Concerts</h5>
              <p class="card-text">
                Créez, modifiez et gérez vos concerts avec facilité.
              </p>
              <router-link to="/concerts" class="btn btn-violet">
                <i class="fas fa-arrow-right me-2"></i>
                Gérer les Concerts
              </router-link>
            </div>
          </div>
        </div>
        <div class="col-lg-5 mb-4">
          <div class="card h-100 text-center">
            <div class="card-body">
              <i class="fas fa-user-plus text-success mb-3" style="font-size: 3rem;"></i>
              <h5 class="card-title">Gestion des Artistes</h5>
              <p class="card-text">
                Enregistrez et gérez vos artistes et groupes.
              </p>
              <router-link to="/artistes" class="btn btn-success">
                <i class="fas fa-arrow-right me-2"></i>
                Gérer les Artistes
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Prochains concerts -->
    <div class="container mb-5" v-if="prochainsConcerts.length > 0">
      <h2 class="text-center mb-4">Prochains Concerts</h2>
      <div class="row justify-content-center">
        <div class="col-lg-4 col-md-6 mb-4" v-for="concert in prochainsConcerts.slice(0, 3)" :key="concert.id">
          <div class="card h-100 text-center">
            <div class="card-body">
              <h6 class="card-title text-primary mb-3">{{ concert.nom }}</h6>
              <div class="mb-3">
                <i class="fas fa-calendar text-muted me-2"></i>
                <small>{{ formatDate(concert.date) }}</small>
              </div>
              <div class="mb-3">
                <i class="fas fa-map-marker-alt text-muted me-2"></i>
                <small>{{ concert.lieu }}</small>
              </div>
              <div class="mb-3">
                <span class="badge bg-secondary">{{ concert.style }}</span>
                <span class="ms-2 fw-bold">{{ concert.prix }}€</span>
              </div>
              <div class="d-flex justify-content-between align-items-center">
                <small class="text-muted">
                  <i class="fas fa-clock me-1"></i>
                  {{ getDaysUntilConcert(concert.date) }} jours
                </small>
                <router-link :to="`/concerts/${concert.id}/edit`" class="btn btn-sm btn-outline-violet">
                  Modifier
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useConcertsStore } from '../stores/concerts'
import { useArtistesStore } from '../stores/artistes'

export default {
  name: 'HomePage',
  setup() {
    const concertsStore = useConcertsStore()
    const artistesStore = useArtistesStore()

    // Charger les données au montage du composant
    onMounted(async () => {
      await concertsStore.fetchConcerts()
      await artistesStore.fetchArtistes()
    })

    // Computed properties pour les statistiques
    const concertsCount = computed(() => concertsStore.totalConcerts)
    const artistesCount = computed(() => artistesStore.totalArtistes)
    const stylesCount = computed(() => concertsStore.uniqueStyles.length)

    // Prochains concerts (les 3 plus proches)
    const prochainsConcerts = computed(() => {
      const now = new Date()
      return concertsStore.concerts
        .filter(concert => new Date(concert.date) > now)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
    })

    // Fonction pour formater une date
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

    // Fonction pour calculer les jours restants
    const getDaysUntilConcert = (concertDate) => {
      return concertsStore.getDaysUntilConcert(concertDate)
    }

    return {
      concertsCount,
      artistesCount,
      stylesCount,
      prochainsConcerts,
      formatDate,
      getDaysUntilConcert
    }
  }
}
</script>

<style scoped>


.card {
  transition: all 0.3s ease-in-out;
  border: none;
  border-radius: 15px;
  overflow: hidden;
}

.card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}

.card-body {
  padding: 2rem;
}

.btn {
  transition: all 0.3s ease-in-out;
  border-radius: 50px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
}

.btn-light:hover {
  background-color: #f8f9fa;
  border-color: #f8f9fa;
}

.badge {
  border-radius: 20px;
  padding: 0.5rem 1rem;
  font-weight: 500;
}

.text-primary {
  color: var(--violet-primary) !important;
}

.text-success {
  color: var(--violet-light) !important;
}

.text-warning {
  color: var(--violet-lighter) !important;
}

/* Animation pour les cartes de statistiques */
.card:nth-child(1) { animation-delay: 0.1s; }
.card:nth-child(2) { animation-delay: 0.2s; }
.card:nth-child(3) { animation-delay: 0.3s; }

/* Effet de parallaxe pour les sections */
.container {
  position: relative;
  z-index: 2;
}

/* Amélioration des icônes */
.fas {
  transition: all 0.3s ease-in-out;
}

.card:hover .fas {
  transform: scale(1.1);
}

/* Responsive amélioré */
@media (max-width: 768px) {
  .display-5 {
    font-size: 2.5rem;
  }
  
  .btn-lg {
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
  }
}

/* Effet de brillance pour les boutons */
.btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.btn:hover::before {
  left: 100%;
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
