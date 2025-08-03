const jwt = require('jsonwebtoken');

// Middleware pour vérifier le token JWT
exports.verifierToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token manquant ou invalide.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.utilisateur = decoded; // Contient id et estAdmin
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Token invalide ou expiré.' });
  }
};

// Middleware pour vérifier si l’utilisateur est admin
exports.verifierAdmin = (req, res, next) => {
  if (!req.utilisateur?.estAdmin) {
    return res.status(403).json({ message: 'Accès refusé : réservé aux administrateurs.' });
  }
  next();
};

// Middleware pour vérifier si l’utilisateur accède à son propre profil
exports.verifierProprietaireOuAdmin = (req, res, next) => {
  const idDemande = req.params.id;
  const idUtilisateur = req.utilisateur?.id;

  if (req.utilisateur?.estAdmin || idDemande === idUtilisateur) {
    return next();
  }

  return res.status(403).json({ message: 'Accès refusé.' });
};
