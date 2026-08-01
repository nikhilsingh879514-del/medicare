import React from "react";
import "./AllDoctors.css";
import DoctorData from "./Doctors.json";
import { useNavigate } from "react-router-dom";

const AllDoctors = () => {

  const navigate = useNavigate();

  return (
    <section className="doctor-section">

      <div className="container">

        <div className="doctor-heading">
          <h5>OUR DOCTORS</h5>
          <h1>Meet Our Expert Doctors</h1>
          <p>
            Our experienced doctors provide world-class healthcare with
            compassion and advanced medical technology.
          </p>
        </div>

        <div className="row">

          {DoctorData.map((doctor) => (

            <div className="col-lg-4 col-md-6 mb-4" key={doctor.id}>

              <div className="doctor-card">

                <img
                  src={new URL(`./${doctor.image}`, import.meta.url).href}
                  alt={doctor.name}
                  className="doctor-img"
                />

                <div className="doctor-content">

                  <h3>{doctor.name}</h3>

                  <h5>{doctor.specialist}</h5>

                  <p><strong>Qualification :</strong> {doctor.qualification}</p>

                  <p><strong>Experience :</strong> {doctor.experience}</p>

                  <p><strong>Patients :</strong> {doctor.patients}</p>

                  <p><strong>Timing :</strong> {doctor.timing}</p>

                  <p><strong>Fee :</strong> {doctor.fee}</p>

                  <h6>⭐ {doctor.rating}</h6>

                  <button
                    className="doctor-btn"
                    onClick={() =>
                      navigate("/appointment", { state: doctor })
                    }
                  >
                    Book Appointment
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default AllDoctors;