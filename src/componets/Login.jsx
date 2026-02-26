import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch(
        "https://api.247ridesng.com/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(loginData),
        },
      );

      const data = await response.json();

      if (data.success) {
        setMessage("Login successful! Welcome back 🎉");
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Login failed.");
    }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="text">
          <h1 className="logo">Cal.com</h1>
          <h2 className="welcome">Welcome back</h2>
        </div>
        <div className="login-box">
          <label>Email address</label>
          <input
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
            type="email"
            placeholder="john.doe@example.com"
          />
          <div className="password-row">
            <label>Password</label>
            <Link to="#" class="forgot">
              Forgot?
            </Link>
          </div>
          <div className="password-wrapper">
            <input
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
              type="password"
              placeholder="**********"
            />
          </div>
          <button onClick={handleLogin} className="signin-btn">
            Sign in
          </button>
          {message && (
            <p
              style={{
                color: message.includes("successful") ? "green" : "red",
              }}
            >
              {message}
            </p>
          )}
          <div className="divider"></div>
          <button className="google-btn">Sign in with Google</button>
          <button className="saml-btn">Sign in with SAML</button>
        </div>
        <p className="signup">
          <Link to="/registration"> Don't have an account?</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
