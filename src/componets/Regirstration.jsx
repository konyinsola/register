import React from "react";
import "./Registration.css";
import { Link } from "react-router-dom";
import { useState } from "react";
const Registration = () => {
  const [registerData, setRegisterData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    password: "",
    verification_type: "",
  });
  const [message, setMessage] = useState("");
  const handleRegister = async () => {
    try {
      const response = await fetch(
        "https://api.247ridesng.com/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(registerData),
        },
      );
      const data = await response.json();
      if (data.success) {
        setMessage("Registration Successful");
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Registration failed");
    }
  };

  return (
    <div className="r-wrapper">
      <div className="form-container">
        <h1 className="logo-r">
          <Link to="/">Cal.com</Link>
        </h1>
        <h2>Register</h2>

        <form>
          <div className="form-group">
            <label>First Name</label>
            <input
              onChange={(e) =>
                setRegisterData({ ...registerData, firstname: e.target.value })
              }
              type="text"
              placeholder="Enter first name"
              required
            />
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input
              onChange={(e) =>
                setRegisterData({ ...registerData, lastname: e.target.value })
              }
              type="text"
              placeholder="Enter last name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              onChange={(e) =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
              type="email"
              placeholder="Enter email"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              onChange={(e) =>
                setRegisterData({ ...registerData, phone: e.target.value })
              }
              type="tel"
              placeholder="Enter phone number"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              onChange={(e) =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
              type="password"
              placeholder="Enter password"
              required
            />
          </div>

          <button onClick={handleRegister} type="submit" class="submit-btn">
            Register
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
        </form>
      </div>
    </div>
  );
};

export default Registration;
