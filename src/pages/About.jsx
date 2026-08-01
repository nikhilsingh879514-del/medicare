import React from "react";
import "./About.css";
import {
  FaHeartbeat,
  FaUserMd,
  FaHospital,
  FaAward,
  FaArrowRight,
} from "react-icons/fa";

const About = () => {
  return (
    <section className="about-section">

       

      <div className="about-content">

        <span>ABOUT US</span>

        <h2>
          We Provide The Best
          <br />
          Healthcare Services
        </h2>

        <p>
          We are committed to providing exceptional healthcare with advanced
          medical technology and experienced doctors. Our goal is to ensure
          every patient receives compassionate, personalized, and high-quality
          treatment in a safe environment.
        </p>

        <div className="about-cards">

          <div className="card">
            <FaHospital />
            <h4>Modern Facility</h4>
            <p>Advanced medical equipment and world-class infrastructure.</p>
          </div>

          <div className="card">
            <FaUserMd />
            <h4>Expert Doctors</h4>
            <p>Highly experienced specialists dedicated to your health.</p>
          </div>

          <div className="card">
            <FaHeartbeat />
            <h4>24/7 Emergency</h4>
            <p>Emergency medical care available round the clock.</p>
          </div>

          <div className="card">
            <FaAward />
            <h4>Quality Service</h4>
            <p>Patient-focused healthcare with trusted medical excellence.</p>
          </div>

        </div>

        <a href="/" className="about-btn">
          Learn More
          <FaArrowRight />
        </a>

      </div>

    </section>
  );
};

export default About;