import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import LogIn from '../src/components/LogIn';
import Home from './components/Home';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('login'); // "login", "register", "forgot", "reset"
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [resetToken, setResetToken] = useState('');
  const [searchParams] = useSearchParams();

  // 🔹 Detecta si viene del link del mail
  useEffect(() => {
    const tokenFromURL = searchParams.get('token');
    const isResetPage = window.location.pathname.includes('/reset-password');

    if (isResetPage && tokenFromURL) {
      setResetToken(tokenFromURL);
      setPage('reset'); // Muestra el formulario de cambio de contraseña
    }
  }, []);

  const handledLoginSuccess = (data) => {
    setUser({ email: data.email, name: data.name }); // Viene del backEnd
    showToast(`Bienvenido ${data.name}`, 'success');
  };

  const showToast = (message, type = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setTimeout(() => setToastMessage(''), 5000);
    console.log('se ejecutaria el showToast');
  };

  return (
    <div className="App">
      {user ? (
        <Home user={user} />
      ) : page === 'login' ? (
        <LogIn
          onLoginSuccess={handledLoginSuccess}
          onShowRegister={() => setPage('register')}
          onShowForgot={() => setPage('forgot')}
          showToast={showToast}
        />
      ) : page === 'register' ? (
        <Register onBack={() => setPage('login')} showToast={showToast} />
      ) : page === 'forgot' ? (
        <ForgotPassword
          onBack={() => setPage('login')}
          onTokenReceived={(token) => {
            setResetToken(token);
            setPage('reset');
          }}
          showToast={showToast}
        />
      ) : page === 'reset' ? (
        <ResetPassword
          token={resetToken}
          onBack={() => setPage('login')}
          showToast={showToast}
        />
      ) : null}

      {/* 🔹 Toast (mensajes de éxito/error) */}
      <div
        className="toast-container position-fixed bottom-0 end-0 p-3"
        style={{ zIndex: 9999 }}
      >
        <div
          className={`toast align-items-center text-bg-${toastType} border-0 ${
            toastMessage ? 'show' : 'hide'
          }`}
          role="alert"
        >
          <div className="d-flex">
            <div className="toast-body">{toastMessage}</div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setToastMessage('')}
            ></button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
