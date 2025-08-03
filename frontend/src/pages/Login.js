import React, { useState } from 'react';
import axios from 'axios';

function Login() {
  const [courriel, setCourriel] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post('http://localhost:3001/login', {
        courriel,
        mot_de_passe: motDePasse
      });

      localStorage.setItem('token', res.data.token);
      setMessage('Connexion réussie. ✅');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur de connexion.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Connexion</h2>

      <form onSubmit={handleLogin}>
        <div>
          <label>Courriel:</label><br />
          <input
            type="email"
            value={courriel}
            onChange={e => setCourriel(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Mot de passe:</label><br />
          <input
            type="password"
            value={motDePasse}
            onChange={e => setMotDePasse(e.target.value)}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: '10px' }}>Se connecter</button>
      </form>

      {message && <p style={{ marginTop: '15px', color: message.includes('réussie') ? 'green' : 'red' }}>{message}</p>}
    </div>
  );
}

export default Login;
