import React, { useState } from "react";
import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = () => {

    if (loginData.email.trim() === "") {
      alert("Please Enter Email");
      return;
    }

    if (loginData.password.trim() === "") {
      alert("Please Enter Password");
      return;
    }

    if (
      loginData.email === "admin@gmail.com" &&
      loginData.password === "123456"
    ) {
      alert("Login Successful");
      navigate("/");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h2>Welcome Back</h2>

        <p className="login-subtitle">
          Login to access your account
        </p>

        <div className="input-box">
          <FaEnvelope className="icon" />
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={loginData.email}
            onChange={handleChange}
          />
        </div>

        <div className="input-box">
          <FaLock className="icon" />
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={loginData.password}
            onChange={handleChange}
          />
        </div>

        <div className="login-options">

          <label>
            <input type="checkbox" />
            Remember Me
          </label>

          <Link to="/forgot-password">
            Forgot Password?
          </Link>

        </div>

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login
        </button>

        <div className="divider">
          <span>OR</span>
        </div>

        <p className="register-text">
          Don't have an account?
        </p>

        <Link
          to="/register"
          className="register-link"
        >
          Create New Account
        </Link>

      </div>
    </div>
  );
};

export default Login;