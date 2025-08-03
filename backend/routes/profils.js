const express = require('express');
const router = express.Router();
const controller = require('../controllers/profilController');
const {
  verifierToken,
  verifierAdmin,
  verifierProprietaireOuAdmin
} = require('../middleware/auth');

// POST /profils — création de compte (publique)
router.post('/', controller.creerUtilisateur);

// GET /profils — liste complète (admin seulement)
router.get('/', verifierToken, verifierAdmin, controller.lireTous);

// GET /profils/:id — lecture d’un seul utilisateur (admin ou soi-même)
router.get('/:id', verifierToken, verifierProprietaireOuAdmin, controller.lireUn);

// PUT /profils/:id — modification (admin ou soi-même)
router.put('/:id', verifierToken, verifierProprietaireOuAdmin, controller.modifier);

// DELETE /profils/:id — suppression (admin seulement)
router.delete('/:id', verifierToken, verifierAdmin, controller.supprimer);

module.exports = router;
