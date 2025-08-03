import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Profile() {
  const [profil, setProfil] = useState(null);
  const [message, setMessage] = useState('');
  const [newPseudo, setNewPseudo] = useState('');

  useEffect(() => {
    const fetchProfil = async () => {
      try {
        const token = localStorage.getItem('token');
        const payload = JSON.parse(atob(token.split('.')[1]));
        const userId = payload.id;

        const res = await axios.get(`http://localhost:3001/profils/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setProfil(res.data);
        setNewPseudo(res.data.pseudo);
      } catch (err) {
        setMessage('Erreur de chargement du profil.');
      }
    };

    fetchProfil();
  }, []);

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem('token');
      const payload = JSON.parse(atob(token.split('.')[1]));
      const userId = payload.id;

      const res = await axios.put(`http://localhost:3001/profils/${userId}`, {
        pseudo: newPseudo
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setMessage('✅ Profil mis à jour.');
      setProfil({ ...profil, pseudo: newPseudo });
    } catch {
      setMessage('❌ Erreur lors de la mise à jour.');
    }
  };

  if (!profil) {
    return <p>Chargement du profil...</p>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Mon Profil</h2>
      <p><strong>ID:</strong> {profil._id}</p>
      <p><strong>Courriel:</strong> {profil.courriel}</p>
      <p><strong>Admin:</strong> {profil.estAdmin ? '✅' : '❌'}</p>

      <div>
        <label>Nouveau pseudo:</label><br />
        <input value={newPseudo} onChange={e => setNewPseudo(e.target.value)} />
        <button onClick={handleUpdate} style={{ marginLeft: '10px' }}>Mettre à jour</button>
      </div>

      {message && <p style={{ marginTop: '15px', color: message.includes('✅') ? 'green' : 'red' }}>{message}</p>}
    </div>
  );
}

export default Profile;
