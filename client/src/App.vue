<!--
  Composant principal de l'application
  Auteur: Mohamed Maliji
  
  Ce composant contient la navigation principale et le router-view
-->

<template>
  <div id="app">
    <!-- Navigation principale -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-violet shadow-sm">
      <div class="container">
        <router-link to="/" class="navbar-brand">
          <i class="fas fa-music me-2"></i>
        </router-link>
        
        <button 
          class="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <router-link to="/" class="nav-link" :class="{ active: $route.name === 'Home' }">
                <i class="fas fa-home me-1"></i>
                Accueil
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/concerts" class="nav-link" :class="{ active: $route.path.startsWith('/concerts') }">
                <i class="fas fa-calendar-alt me-1"></i>
                Concerts
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/artistes" class="nav-link" :class="{ active: $route.path.startsWith('/artistes') }">
                <i class="fas fa-users me-1"></i>
                Artistes
              </router-link>
            </li>
          </ul>
          
          <!-- Informations sur l'application -->
          <ul class="navbar-nav">
            <li class="nav-item">
              <span class="navbar-text">
                <i class="fas fa-user me-1"></i>
                Mohamed Maliji
              </span>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Contenu principal -->
    <main class="container-fluid py-4">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="footer-modern mt-5">
      <div class="container py-4">
        <div class="row align-items-center">
          <div class="col-12 text-center">
            <div class="d-flex align-items-center justify-content-center">
              <i class="fas fa-user-circle text-violet me-2"></i>
              <span class="fw-semibold">Mohamed Maliji</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
/* Styles globaux de l'application */
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

/* Styles pour la navigation */
.navbar-brand {
  font-weight: bold;
  font-size: 1.5rem;
}

.nav-link {
  font-weight: 500;
  transition: color 0.2s ease-in-out;
}

.nav-link:hover {
  color: rgba(255, 255, 255, 0.8) !important;
}

.nav-link.active {
  color: #fff !important;
  font-weight: 600;
}

/* Styles pour les cartes */
.card {
  border: none;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
  transition: box-shadow 0.15s ease-in-out;
}

.card:hover {
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

/* Styles pour les boutons */
.btn {
  font-weight: 500;
  transition: all 0.2s ease-in-out;
}

.btn:hover {
  transform: translateY(-1px);
}

/* Styles pour les badges */
.badge {
  font-size: 0.75em;
  font-weight: 500;
}

/* Styles pour les formulaires */
.form-control:focus,
.form-select:focus {
  border-color: #86b7fe;
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
}

/* Styles pour les alertes */
.alert {
  border: none;
  border-radius: 0.5rem;
}

/* Styles pour les modales */
.modal-content {
  border: none;
  border-radius: 0.5rem;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

/* Styles pour les listes */
.list-group-item {
  border: 1px solid rgba(0, 0, 0, 0.125);
  transition: background-color 0.15s ease-in-out;
}

.list-group-item:hover {
  background-color: #f8f9fa;
}

/* Styles pour les icônes */
.fas, .far, .fab {
  font-size: 0.9em;
}

/* Responsive */
@media (max-width: 768px) {
  .container-fluid {
    padding-left: 1rem;
    padding-right: 1rem;
  }
  
  .navbar-brand {
    font-size: 1.25rem;
  }
  
  .btn-lg {
    padding: 0.5rem 1rem;
    font-size: 1rem;
  }
}

/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

/* Styles pour les spinners */
.spinner-border {
  width: 2rem;
  height: 2rem;
}

/* Styles pour les tooltips */
.tooltip {
  font-size: 0.875rem;
}

/* Styles pour les dropdowns */
.dropdown-menu {
  border: none;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
  border-radius: 0.5rem;
}

.dropdown-item {
  transition: background-color 0.15s ease-in-out;
}

.dropdown-item:hover {
  background-color: #f8f9fa;
}

/* Styles pour le footer moderne */
.footer-modern {
  background: #f8f9fa;
  border-top: 3px solid var(--violet-primary);
  position: relative;
}

.footer-modern::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--violet-primary);
}

.footer-modern .badge {
  border-radius: 20px;
  padding: 0.5rem 1rem;
  font-weight: 500;
}

.footer-modern .fas {
  transition: all 0.3s ease-in-out;
}

.footer-modern:hover .fas {
  transform: scale(1.1);
}

/* Thème violet harmonisé */
:root {
  --violet-primary: #8b5cf6;
  --violet-dark: #7c3aed;
  --violet-darker: #6d28d9;
  --violet-light: #a855f7;
  --violet-lighter: #c084fc;
  --violet-lightest: #d8b4fe;
}

.bg-violet {
  background: var(--violet-primary) !important;
}

.text-violet {
  color: var(--violet-primary) !important;
}

.btn-violet {
  background: var(--violet-primary);
  border: none;
  color: white;
}

.btn-violet:hover {
  background: var(--violet-dark);
  color: white;
  transform: translateY(-2px);
}

.btn-outline-violet {
  border: 2px solid var(--violet-primary);
  color: var(--violet-primary);
  background: transparent;
}

.btn-outline-violet:hover {
  background: var(--violet-primary);
  color: white;
  border-color: var(--violet-primary);
}

.badge-violet {
  background: var(--violet-primary);
  color: white;
}

/* Mise à jour des couleurs primaires */
.text-primary {
  color: var(--violet-primary) !important;
}

.bg-primary {
  background: var(--violet-primary) !important;
}

.btn-primary {
  background: var(--violet-primary);
  border: none;
}

.btn-primary:hover {
  background: var(--violet-dark);
}

.btn-success {
  background: var(--violet-primary);
  border: none;
}

.btn-success:hover {
  background: var(--violet-dark);
}

.text-success {
  color: var(--violet-light) !important;
}

.text-warning {
  color: var(--violet-lighter) !important;
}
</style>
