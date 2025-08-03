const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Route : POST /login
router.post('/', async (req, res) => {
  const { courriel, mot_de_passe } = req.body;

  if (!courriel || !mot_de_passe) {
    return res.status(400).json({ message: 'Champs requis manquants.' });
  }

  const utilisateur = await User.findOne({ courriel });
  if (!utilisateur) {
    return res.status(401).json({ message: 'Identifiants invalides.' });
  }

  const motdepasseValide = await bcrypt.compare(mot_de_passe, utilisateur.mot_de_passe);
  if (!motdepasseValide) {
    return res.status(401).json({ message: 'Identifiants invalides.' });
  }

  const token = jwt.sign(
    {
      id: utilisateur._id.toString(),
      estAdmin: utilisateur.estAdmin
    },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  res.json({
    message: 'Connexion réussie.',
    token
  });
});

module.exports = router;
