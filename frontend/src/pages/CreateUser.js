import React, { useState } from 'react';
import axios from 'axios';

function CreateUser() {
  const [pseudo, setPseudo] = useState('');
  const [courriel, setCourriel] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [estAdmin, setEstAdmin] = useState(false);
  const [longueurMdp, setLongueurMdp] = useState(12);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post('http://localhost:3001/profils', {
        pseudo,
        courriel,
        mot_de_passe: motDePasse,
        estAdmin
      });

      setMessage(res.data.message || 'Utilisateur créé avec succès.');
      setPseudo('');
      setCourriel('');
      setMotDePasse('');
      setEstAdmin(false);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur lors de la création.');
    }
  };

  const genererMotDePasse = async () => {
    try {
      const res = await axios.get(`http://localhost:3001/motdepasse/${longueurMdp}`);
      setMotDePasse(res.data.motDePasse);
    } catch {
      setMessage('Erreur lors de la génération du mot de passe.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Créer un nouvel utilisateur</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Pseudo:</label><br />
          <input value={pseudo} onChange={e => setPseudo(e.target.value)} required />
        </div>

        <div>
          <label>Courriel:</label><br />
          <input type="email" value={courriel} onChange={e => setCourriel(e.target.value)} required />
        </div>

        <div>
          <label>Mot de passe:</label><br />
          <input value={motDePasse} onChange={e => setMotDePasse(e.target.value)} required />
        </div>

        <div style={{ marginTop: '5px' }}>
          <label>Longueur mot de passe:</label>
          <input
            type="number"
            value={longueurMdp}
            onChange={e => setLongueurMdp(e.target.value)}
            min="4"
            max="32"
            style={{ width: '60px', marginLeft: '10px' }}
          />
          <button type="button" onClick={genererMotDePasse} style={{ marginLeft: '10px' }}>
            Générer
          </button>
        </div>

        <div>
          <label>
            <input type="checkbox" checked={estAdmin} onChange={e => setEstAdmin(e.target.checked)} />
            Compte administrateur
          </label>
        </div>

        <button type="submit" style={{ marginTop: '10px' }}>Créer</button>
      </form>

      {message && <p style={{ marginTop: '15px', color: 'green' }}>{message}</p>}
    </div>
  );
}

export default CreateUser;
