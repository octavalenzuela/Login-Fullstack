import React, { useState } from 'react'
import axios from 'axios'

const FormResetPassword = ({ token, onBack, showToast }) => {

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(password !== confirmPassword){
      showToast('Las credenciales no coinciden', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8080/api/auth/reset-password', {
        token,
        newPassword: password
      });

      showToast(response.data.message,'success');
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      const msg = error.response?.data?.message || 'Error al cambiar la contraseña';
      showToast(msg, 'error');
    } finally{
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className='form-reset-password'>
      <h2> Cambiar contraseña</h2>
      
      <input 
        type='password'
        placeholder='Nueva contraseña'
        value={password}
        onChange={(e)=> setPassword(e.target.value)}
        required
      />

      <input 
        type='password'
        placeholder='Confirmar contraseña'
        value={confirmPassword}
        onChange={(e)=> setConfirmPassword(e.target.value)}
        required
      />

      <button type='submit' disabled={loading}>
        {loading ? 'Cambiando...' : 'Cambiar contraseña'}
      </button>
      
    </form>
  )
}

export default FormResetPassword