function genererMotDePasse(longueur) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let motDePasse = '';

  for (let i = 0; i < longueur; i++) {
    const index = Math.floor(Math.random() * alphabet.length);
    motDePasse += alphabet[index];
  }

  return motDePasse;
}

module.exports = genererMotDePasse;
