# Gestion de Concerts Musicaux

**Auteur :** Mohamed Maliji

## Instructions d'installation

### Prérequis
- Node.js (version 14 ou supérieure)
- npm

### Installation

1. **Cloner le projet**
   ```bash
   git clone <url-du-repo>
   cd Vue.js\ Rattrapage
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Installer les dépendances du client**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Démarrer l'application**
   ```bash
   # Démarrer le serveur backend
   npm start
   
   # Dans un autre terminal, démarrer le frontend
    npm run client
   ```

5. **Accéder à l'application**
   - Frontend : http://localhost:8083
   - API Backend : http://localhost:3001/api

### Scripts disponibles

- `npm start` : Démarre le serveur backend
- `npm run dev` : Démarre le serveur backend en mode développement
- `npm run install:all` : Installe toutes les dépendances (backend + frontend)