import React, { useState } from "react";
import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaChevronDown,
} from "react-icons/fa";

const Register = () => {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    gender: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = () => {

    if (user.username.trim() === "") {
      alert("Please Enter Username");
      return;
    }

    if (user.email.trim() === "") {
      alert("Please Enter Email");
      return;
    }

    if (user.password.trim() === "") {
      alert("Please Enter Password");
      return;
    }

    if (user.gender === "") {
      alert("Please Select Gender");
      return;
    }

    // Local Storage me Save
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful");

    navigate("/login");
  };

  return (
    <div className="register-container">
      <div className="register-box">

        <h2>Registration</h2>

        <div className="input-box">
          <FaUser className="icon" />
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={user.username}
            onChange={handleChange}
          />
        </div>

        <div className="input-box">
          <FaEnvelope className="icon" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
          />
        </div>

        <div className="input-box">
          <FaLock className="icon" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
          />
        </div>

        <div className="select-box">
          <select
            name="gender"
            value={user.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <FaChevronDown className="down-icon" />
        </div>

        <button
          className="register-btn"
          onClick={handleRegister}
        >
          Register
        </button>

        <p className="login-text">
          Already have an account?
        </p>

        <Link to="/login" className="login-link">
          Login
        </Link>

      </div>
    </div>
  );
};

export default Register;