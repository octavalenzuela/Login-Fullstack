import React from 'react';
import '../Home.css';

const Home = ({ user, onLogout }) => {
  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Bienvenido, {user.name}!</h1>
        <p>Nos alegra verte de nuevo 👋</p>
      </div>
    </div>
  );
};

export default Home;
