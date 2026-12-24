import React, { useState } from "react";
import "./Login.css";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const Submit = () => {
    console.log("submitted", { email, password });
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  return (
    
    <div className="login-container">
        <div className="login-box">
        <h1>Welcome!</h1>
        <p>Please Sign in or Log in to get started!</p>

        
        <div className="login-inputs">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />


          <button type="button" className="login-btn" onClick={Submit}>
            Sign up
          </button>


          <button type="button" className="login-btn" onClick={Submit}>
            Log in
          </button>

          <a href="#forgot">Forgot Password?</a>
        </div>
      </div>

    </div>
  );
}

export default Login;
