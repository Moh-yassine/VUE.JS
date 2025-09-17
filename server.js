/**
 * Serveur NodeJS pour l'API de gestion de concerts musicaux
 * Auteur: Mohamed Maliji
 * 
 * Ce serveur fournit une API REST pour gérer les concerts et artistes
 * avec stockage des données dans des fichiers JSON
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs-extra');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware pour parser le JSON et gérer les CORS
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Chemins vers les fichiers de données JSON
const CONCERTS_FILE = path.join(__dirname, 'data', 'concerts.json');
const ARTISTES_FILE = path.join(__dirname, 'data', 'artistes.json');

// Créer le dossier data s'il n'existe pas
fs.ensureDirSync(path.join(__dirname, 'data'));

/**
 * Fonction utilitaire pour lire les données depuis un fichier JSON
 * @param {string} filePath - Chemin vers le fichier JSON
 * @returns {Object} - Données parsées du fichier
 */
async function readJsonFile(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // Si le fichier n'existe pas, retourner un objet vide
    return { concerts: [] } || { artistes: [] };
  }
}

/**
 * Fonction utilitaire pour écrire les données dans un fichier JSON
 * @param {string} filePath - Chemin vers le fichier JSON
 * @param {Object} data - Données à écrire
 */
async function writeJsonFile(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

// ===== ROUTES API POUR LES CONCERTS =====

/**
 * GET /api/concerts
 * Récupère tous les concerts avec filtres optionnels
 */
app.get('/api/concerts', async (req, res) => {
  try {
    const data = await readJsonFile(CONCERTS_FILE);
    let concerts = data.concerts || [];

    // Filtrage par style musical
    if (req.query.style) {
      concerts = concerts.filter(concert => 
        concert.style.toLowerCase() === req.query.style.toLowerCase()
      );
    }

    // Filtrage par artiste
    if (req.query.artiste) {
      const artisteId = parseInt(req.query.artiste);
      concerts = concerts.filter(concert => 
        concert.artistesIds && concert.artistesIds.includes(artisteId)
      );
    }

    res.json(concerts);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des concerts' });
  }
});

/**
 * GET /api/concerts/:id
 * Récupère un concert par son ID
 */
app.get('/api/concerts/:id', async (req, res) => {
  try {
    const data = await readJsonFile(CONCERTS_FILE);
    const concerts = data.concerts || [];
    const concert = concerts.find(c => c.id === parseInt(req.params.id));

    if (!concert) {
      return res.status(404).json({ error: 'Concert non trouvé' });
    }

    res.json(concert);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération du concert' });
  }
});

/**
 * POST /api/concerts
 * Crée un nouveau concert
 */
app.post('/api/concerts', async (req, res) => {
  try {
    const data = await readJsonFile(CONCERTS_FILE);
    const concerts = data.concerts || [];

    // Validation des données requises
    const { nom, date, lieu, style, prix } = req.body;
    if (!nom || !date || !lieu || !style || !prix) {
      return res.status(400).json({ 
        error: 'Les champs nom, date, lieu, style et prix sont obligatoires' 
      });
    }

    // Créer le nouveau concert avec un ID unique
    const nouveauConcert = {
      id: concerts.length > 0 ? Math.max(...concerts.map(c => c.id)) + 1 : 1,
      nom,
      date,
      lieu,
      style,
      prix: parseFloat(prix),
      description: req.body.description || '',
      artistesIds: req.body.artistesIds || [],
      capacite: req.body.capacite || null,
      statut: req.body.statut || 'planifie'
    };

    concerts.push(nouveauConcert);
    await writeJsonFile(CONCERTS_FILE, { concerts });

    res.status(201).json(nouveauConcert);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la création du concert' });
  }
});

/**
 * PUT /api/concerts/:id
 * Met à jour un concert existant
 */
app.put('/api/concerts/:id', async (req, res) => {
  try {
    const data = await readJsonFile(CONCERTS_FILE);
    const concerts = data.concerts || [];
    const concertIndex = concerts.findIndex(c => c.id === parseInt(req.params.id));

    if (concertIndex === -1) {
      return res.status(404).json({ error: 'Concert non trouvé' });
    }

    // Mettre à jour le concert
    concerts[concertIndex] = {
      ...concerts[concertIndex],
      ...req.body,
      id: parseInt(req.params.id) // S'assurer que l'ID ne change pas
    };

    await writeJsonFile(CONCERTS_FILE, { concerts });
    res.json(concerts[concertIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la mise à jour du concert' });
  }
});

/**
 * DELETE /api/concerts/:id
 * Supprime un concert
 */
app.delete('/api/concerts/:id', async (req, res) => {
  try {
    const data = await readJsonFile(CONCERTS_FILE);
    const concerts = data.concerts || [];
    const concertIndex = concerts.findIndex(c => c.id === parseInt(req.params.id));

    if (concertIndex === -1) {
      return res.status(404).json({ error: 'Concert non trouvé' });
    }

    concerts.splice(concertIndex, 1);
    await writeJsonFile(CONCERTS_FILE, { concerts });

    res.json({ message: 'Concert supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la suppression du concert' });
  }
});

// ===== ROUTES API POUR LES ARTISTES =====

/**
 * GET /api/artistes
 * Récupère tous les artistes avec filtres optionnels
 */
app.get('/api/artistes', async (req, res) => {
  try {
    const data = await readJsonFile(ARTISTES_FILE);
    let artistes = data.artistes || [];

    // Filtrage par genre musical
    if (req.query.genre) {
      artistes = artistes.filter(artiste => 
        artiste.genre.toLowerCase() === req.query.genre.toLowerCase()
      );
    }

    res.json(artistes);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des artistes' });
  }
});

/**
 * GET /api/artistes/:id
 * Récupère un artiste par son ID
 */
app.get('/api/artistes/:id', async (req, res) => {
  try {
    const data = await readJsonFile(ARTISTES_FILE);
    const artistes = data.artistes || [];
    const artiste = artistes.find(a => a.id === parseInt(req.params.id));

    if (!artiste) {
      return res.status(404).json({ error: 'Artiste non trouvé' });
    }

    res.json(artiste);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération de l\'artiste' });
  }
});

/**
 * POST /api/artistes
 * Crée un nouvel artiste
 */
app.post('/api/artistes', async (req, res) => {
  try {
    const data = await readJsonFile(ARTISTES_FILE);
    const artistes = data.artistes || [];

    // Validation des données requises
    const { nom, genre, biographie } = req.body;
    if (!nom || !genre || !biographie) {
      return res.status(400).json({ 
        error: 'Les champs nom, genre et biographie sont obligatoires' 
      });
    }

    // Créer le nouvel artiste avec un ID unique
    const nouvelArtiste = {
      id: artistes.length > 0 ? Math.max(...artistes.map(a => a.id)) + 1 : 1,
      nom,
      genre,
      biographie,
      origine: req.body.origine || '',
      membres: req.body.membres || null,
      albumsCount: req.body.albumsCount || 0,
      siteWeb: req.body.siteWeb || '',
      image: req.body.image || ''
    };

    artistes.push(nouvelArtiste);
    await writeJsonFile(ARTISTES_FILE, { artistes });

    res.status(201).json(nouvelArtiste);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la création de l\'artiste' });
  }
});

/**
 * PUT /api/artistes/:id
 * Met à jour un artiste existant
 */
app.put('/api/artistes/:id', async (req, res) => {
  try {
    const data = await readJsonFile(ARTISTES_FILE);
    const artistes = data.artistes || [];
    const artisteIndex = artistes.findIndex(a => a.id === parseInt(req.params.id));

    if (artisteIndex === -1) {
      return res.status(404).json({ error: 'Artiste non trouvé' });
    }

    // Mettre à jour l'artiste
    artistes[artisteIndex] = {
      ...artistes[artisteIndex],
      ...req.body,
      id: parseInt(req.params.id) // S'assurer que l'ID ne change pas
    };

    await writeJsonFile(ARTISTES_FILE, { artistes });
    res.json(artistes[artisteIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'artiste' });
  }
});

/**
 * DELETE /api/artistes/:id
 * Supprime un artiste
 */
app.delete('/api/artistes/:id', async (req, res) => {
  try {
    const data = await readJsonFile(ARTISTES_FILE);
    const artistes = data.artistes || [];
    const artisteIndex = artistes.findIndex(a => a.id === parseInt(req.params.id));

    if (artisteIndex === -1) {
      return res.status(404).json({ error: 'Artiste non trouvé' });
    }

    artistes.splice(artisteIndex, 1);
    await writeJsonFile(ARTISTES_FILE, { artistes });

    res.json({ message: 'Artiste supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la suppression de l\'artiste' });
  }
});

// Route de test pour vérifier que l'API fonctionne
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'API de gestion de concerts musicaux fonctionnelle',
    timestamp: new Date().toISOString(),
    author: 'Mohamed Maliji'
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🎵 Serveur API démarré sur le port ${PORT}`);
  console.log(`📡 API disponible sur http://localhost:${PORT}/api`);
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
});
