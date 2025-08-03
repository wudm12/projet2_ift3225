import React from 'react';

function APIDocs() {
  const baseURL = 'http://localhost:3001';

  const adminRoutes = [
    {
      method: 'POST',
      path: '/profils',
      desc: 'Créer un utilisateur (accessible à tous)',
      curl: `curl -X POST ${baseURL}/profils -H "Content-Type: application/json" -d '{"pseudo":"Alice","courriel":"alice@mail.com","mot_de_passe":"test123","estAdmin":true}'`
    },
    {
      method: 'GET',
      path: '/profils',
      desc: 'Afficher tous les utilisateurs (admin uniquement)',
      curl: `curl -X GET ${baseURL}/profils -H "Authorization: Bearer <token>"`
    },
    {
      method: 'GET',
      path: '/profils/:id',
      desc: 'Afficher un utilisateur spécifique (admin ou soi-même)',
      curl: `curl -X GET ${baseURL}/profils/ID_UTILISATEUR -H "Authorization: Bearer <token>"`
    },
    {
      method: 'PUT',
      path: '/profils/:id',
      desc: 'Modifier un utilisateur (admin ou soi-même)',
      curl: `curl -X PUT ${baseURL}/profils/ID_UTILISATEUR -H "Authorization: Bearer <token>" -H "Content-Type: application/json" -d '{"pseudo":"NouveauPseudo"}'`
    },
    {
      method: 'DELETE',
      path: '/profils/:id',
      desc: 'Supprimer un utilisateur (admin uniquement)',
      curl: `curl -X DELETE ${baseURL}/profils/ID_UTILISATEUR -H "Authorization: Bearer <token>"`
    },
    {
      method: 'GET',
      path: '/motdepasse/:longueur',
      desc: 'Générer un mot de passe aléatoire',
      curl: `curl ${baseURL}/motdepasse/12`
    },
    {
      method: 'POST',
      path: '/login',
      desc: 'Connexion (retourne un token JWT)',
      curl: `curl -X POST ${baseURL}/login -H "Content-Type: application/json" -d '{"courriel":"alice@mail.com","mot_de_passe":"test123"}'`
    }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>📘 Documentation de l'API REST</h2>

      {adminRoutes.map((route, i) => (
        <div key={i} style={{ marginBottom: '20px' }}>
          <strong>{route.method}</strong> <code>{route.path}</code>
          <p>{route.desc}</p>
          <pre style={{ background: '#f4f4f4', padding: '10px' }}>
            {route.curl}
          </pre>
        </div>
      ))}
    </div>
  );
}

export default APIDocs;
