import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token'); // On suppose que le token est stocké ici

    axios.get('http://localhost:3001/profils', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => {
      setUtilisateurs(res.data);
    })
    .catch(err => {
      setErreur("Erreur d'accès ou non autorisé.");
    });
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Liste des utilisateurs (Admin)</h2>
      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

      {utilisateurs.length > 0 ? (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Pseudo</th>
              <th>Courriel</th>
              <th>Admin ?</th>
            </tr>
          </thead>
          <tbody>
            {utilisateurs.map(user => (
              <tr key={user._id}>
                <td>{user._id}</td>
                <td>{user.pseudo}</td>
                <td>{user.courriel}</td>
                <td>{user.estAdmin ? '✅' : '❌'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !erreur && <p>Aucun utilisateur trouvé.</p>
      )}
    </div>
  );
}

export default AdminDashboard;
