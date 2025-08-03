const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const profilsRoutes = require('./routes/profils');
const loginRoutes = require('./routes/login');

const app = express();

// Middleware de base
app.use(cors());
app.use(express.json());

// Connexion à MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connecté à MongoDB'))
.catch((err) => console.error('❌ Erreur MongoDB :', err));

// Routes principales (avec préfixe /api)
app.use('/api/profils', profilsRoutes);   // Toutes les routes CRUD
app.use('/api/login', loginRoutes);       // Route de connexion

// Route de génération de mot de passe
const genererMotDePasse = require('./utils/passwordGenerator');
app.get('/api/motdepasse/:longueur', (req, res) => {
  const longueur = parseInt(req.params.longueur);
  if (isNaN(longueur) || longueur < 1) {
    return res.status(400).json({ message: 'Longueur invalide.' });
  }
  const motdepasse = genererMotDePasse(longueur);
  res.json({ motDePasse: motdepasse });
});

module.exports = app;
