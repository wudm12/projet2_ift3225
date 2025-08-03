const User = require('../models/User');
const bcrypt = require('bcryptjs');
const axios = require('axios');

// Fonction pour valider l’email via API (ex: Maileroo ou SendGrid)
/*
async function isEmailValid(email) {
  try {
    const response = await axios.get(`https://api.mailcheck.ai/email/${email}`);
    return response.data.valid;
  } catch (error) {
    return false;
  }
}
*/

function isEmailValid(email) {
  return true; // Validation désactivée temporairement
}



exports.creerUtilisateur = async (req, res) => {
  const { pseudo, courriel, mot_de_passe, estAdmin } = req.body;

  if (!pseudo || !courriel || !mot_de_passe) {
    return res.status(400).json({ message: 'Champs requis manquants.' });
  }

  const emailValide = await isEmailValid(courriel);
  if (!emailValide) {
    return res.status(400).json({ message: 'Adresse courriel invalide.' });
  }

  const existing = await User.findOne({ courriel });
  if (existing) {
    return res.status(409).json({ message: 'Ce courriel est déjà utilisé.' });
  }

  const hashed = await bcrypt.hash(mot_de_passe, 10);

  const utilisateur = new User({
    pseudo,
    courriel,
    mot_de_passe: hashed,
    estAdmin: estAdmin || false
  });

  await utilisateur.save();
  res.status(201).json({ message: 'Utilisateur créé avec succès.' });
};

exports.lireTous = async (req, res) => {
  const utilisateurs = await User.find({}, { mot_de_passe: 0 });
  res.json(utilisateurs);
};

exports.lireUn = async (req, res) => {
  const { id } = req.params;
  const utilisateur = await User.findById(id, { mot_de_passe: 0 });

  if (!utilisateur) {
    return res.status(404).json({ message: 'Utilisateur introuvable.' });
  }

  res.json(utilisateur);
};

exports.modifier = async (req, res) => {
  const { id } = req.params;
  const { pseudo, courriel, mot_de_passe } = req.body;

  const utilisateur = await User.findById(id);
  if (!utilisateur) {
    return res.status(404).json({ message: 'Utilisateur introuvable.' });
  }

  if (courriel && courriel !== utilisateur.courriel) {
    const emailValide = await isEmailValid(courriel);
    if (!emailValide) {
      return res.status(400).json({ message: 'Courriel invalide.' });
    }
    const duplicate = await User.findOne({ courriel });
    if (duplicate && duplicate._id.toString() !== id) {
      return res.status(409).json({ message: 'Ce courriel est déjà utilisé.' });
    }
    utilisateur.courriel = courriel;
  }

  if (pseudo) utilisateur.pseudo = pseudo;
  if (mot_de_passe) utilisateur.mot_de_passe = await bcrypt.hash(mot_de_passe, 10);

  await utilisateur.save();
  res.json({ message: 'Utilisateur mis à jour.' });
};

exports.supprimer = async (req, res) => {
  const { id } = req.params;
  const utilisateur = await User.findById(id, { mot_de_passe: 0 });

  if (!utilisateur) {
    return res.status(404).json({ message: 'Utilisateur introuvable.' });
  }

  await User.findByIdAndDelete(id);
  res.json({ message: 'Utilisateur supprimé.', utilisateur });
};
