import React, { useState } from 'react';
import axios from 'axios';

const ResetPassword = ({ token, onBack, showToast }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      showToast('Complete todos los campos', 'danger');
      return;
    }

    if (password !== confirmPassword) {
      showToast('Las contraseñas no coinciden', 'danger');
      return;
    }

    setLoading(true);

    try {
      // Endpoint correcto y parámetro coincide con backend
      const response = await axios.post('http://localhost:8080/api/auth/reset-password', {
        token,
        newPassword: password
      });

      // Tu backend devuelve un string como mensaje
      showToast(response.data, 'success');
      setPassword('');
      setConfirmPassword('');
      onBack(); // Volver al login
    } catch (error) {
      console.error(error);
      showToast(error.response?.data || 'Error al actualizar contraseña', 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h3>Restablecer contraseña</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Nueva contraseña</label>
          <input
            type="password"
            id="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingrese nueva contraseña"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="confirmPassword" className="form-label">Confirmar contraseña</label>
          <input
            type="password"
            id="confirmPassword"
            className="form-control"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repita la contraseña"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Actualizando...' : 'Actualizar contraseña'}
        </button>
        <button type="button" className="btn btn-secondary ms-2" onClick={onBack}>
          Volver
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
