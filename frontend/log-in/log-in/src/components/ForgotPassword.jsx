import React, { useState } from 'react';
import axios from 'axios';
import '../ForgotPassword.css';

const ForgotPassword = ({ onBack, showToast }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      showToast('Ingrese un email válido.', 'danger');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8080/api/auth/forgot-password', { email });
      showToast(response.data, 'success');
      setEmail('');
    } catch (error) {
      console.error(error);
      showToast(error.response?.data || 'Error al enviar el mail', 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-form">
        <h2>Recuperar contraseña</h2>
        <p>Ingrese su correo electrónico y le enviaremos un enlace para restablecer su contraseña.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar enlace'}
          </button>

          <button type="button" onClick={onBack}>
            Volver al inicio de sesión
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
