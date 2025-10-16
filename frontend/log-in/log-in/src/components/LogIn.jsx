import { useState } from 'react';
import axios from 'axios';
import '../login.css';

const LogIn = ({ onLoginSuccess, onShowRegister, showToast, onShowForgot }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  
  //handleSubmit evita que el formulario recargue la página
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/users/login",{
        email,
        password,
      });
      console.log("Respuesta backend:", response.data);
      setMessage(response.data.message)
      onLoginSuccess({
        id: response.data.id,
        name: response.data.name,
        email: response.data.email
      });
        showToast('Logeado correctamente', 'success')
    } catch (error) {
      showToast('Error al loguear', 'danger')
      setMessage(error.response?.data?.message || "Error en el login")
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Log In</button>
        <button
          type="button"
          onClick={onShowRegister}
          style={{ marginTop: "10px" }}
        >
          Registrarse
        </button>
        <div className="mt-3">
        <button type="button" onClick={onShowForgot}>
          ¿Olvidaste tu contraseña?
        </button>
      </div>
      </form>

       
    </div>
  );
};

export default LogIn;
