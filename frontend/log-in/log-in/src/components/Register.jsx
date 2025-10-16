import { useState } from 'react';
import axios from 'axios';

const Register = ({ onBack, showToast }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState("");
 // const [message, setMessage] = useState("")

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/users/register", {
      name,
      email,
      password,
      user,
    });

    //setMessage('Usuario registrado correctamente')
    console.log(response.data)

    //volvemos al login
    showToast('Registro exitoso', 'success');
    onBack();
    } catch (error) {
      console.error(error);
      showToast('Error al registrase', 'danger')
      //setMessage('Error al registrar usuario')
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleRegister} className="login-form">
        <h2>Registro</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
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
        <input
          type="text"
          placeholder="User"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          required
        />
        <button type="submit">Registrar</button>
        <button
          type="button"
          onClick={onBack}
          style={{ marginTop: "10px" }}
        >
          Volver
        </button>
      </form>
    
    </div>
  );
};

export default Register;
