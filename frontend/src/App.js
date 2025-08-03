
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import CreateUser from './pages/CreateUser';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import APIDocs from './pages/APIDocs';

function App() {
  return (
    <Router>
      <div style={{ padding: '20px' }}>
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '10px' }}>Créer un utilisateur</Link>
          <Link to="/login" style={{ marginRight: '10px' }}>Connexion</Link>
          <Link to="/admin" style={{ marginRight: '10px' }}>Dashboard admin</Link>
          <Link to="/profil" style={{ marginRight: '10px' }}>Mon profil</Link>
          <Link to="/api-docs">Docs API</Link>
        </nav>

        <Routes>
          <Route path="/" element={<CreateUser />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profil" element={<Profile />} />
          <Route path="/api-docs" element={<APIDocs />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
