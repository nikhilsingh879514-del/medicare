import React from "react";
import "./WhyChoose.css";
import Image1 from "../../../assets/images/hospital/personalize.png";

const WhyChoose = () => {
  return (
  <section className="why-section">
  <div className="container">
    <div className="row align-items-center">

      <div className="col-lg-6">
        <h1>Why Choose Us?</h1>
        <p>
          We provide trusted healthcare services with compassion,
          advanced technology and experienced doctors.
        </p>

        <div className="feature">✔ Personalized Care</div>
        <div className="feature">✔ Expert Doctors</div>
        <div className="feature">✔ 24×7 Emergency</div>
        <div className="feature">✔ Modern Equipment</div>

        <button className="btn btn-primary mt-4">
          Learn More
        </button>
      </div>

      <div className="col-lg-6 text-center">
        <img src={Image1} className="doctor-img" alt="" />
      </div>

    </div>
  </div>
</section>
  );
};

export default WhyChoose;