import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
// import './Login.css';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
 const navigation = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
     if(username ==  1 && password == 1)
      onLogin(true); 
      navigation('/');
    } else {
      alert('Enter username and password');
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
