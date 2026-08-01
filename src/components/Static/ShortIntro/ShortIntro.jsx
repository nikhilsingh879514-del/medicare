import React from "react";
import "./ShortIntro.css";
import ImageHos from "../../../assets/images/Hospital/p1.png";

const ShortIntro = () => {
  return (
    <div className="intro-container">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Image */}
          <div className="col-lg-6 col-md-6 img-container">
            <img
              src={ImageHos}
              alt="Hospital"
              className="hospital-image"
            />
          </div>

          {/* Right Content */}
          <div className="col-lg-6 col-md-6 content-box">

            <span className="section-title">
              ABOUT OUR HOSPITAL
            </span>

            <h2>
              Delivering Exceptional Healthcare
              <br />
              <span>With Compassion & Excellence</span>
            </h2>

            <p>
              At <strong>Medicare Hospital</strong>, we are committed to
              providing world-class healthcare with experienced doctors,
              advanced medical technology, and compassionate patient care.
              Our mission is to improve lives through quality treatment,
              innovation, and excellence in every service we provide.
            </p>

            <p>
              From emergency services to specialized medical care, we ensure
              that every patient receives personalized attention in a safe,
              modern, and comfortable environment.
            </p>

             <div className="intro-buttons">
    <button className="read-btn">
        Learn More
    </button>

    <button className="contact-btn">
        Contact Us
    </button>
</div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ShortIntro;