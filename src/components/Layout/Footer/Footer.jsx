import React from "react";
import { FaHeart, FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-content">

        <h3>Hospital Nikhil</h3>

        <p>
          Caring for your health with trusted doctors, advanced technology,
          and compassionate healthcare services.
        </p>

        <div className="social-icons">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaLinkedinIn /></a>
          <a href="#"><FaGithub /></a>
        </div>

        <hr />

        <h5>
          © 2026 <span>Nikhil Singh</span> | Made with{" "}
          <FaHeart className="heart" /> by{" "}
          <strong>Nikhil Singh</strong> 🇮🇳
        </h5>

      </div>

    </footer>
  );
};

export default Footer;