import React from "react";
import "./PatientReview.css";
import ReviewData from "./PatientReviews.json";
import UserPic from "./userpic.png";

const PatientReview = () => {
  return (
    <section className="review-container">

      <div className="heading-container">
        <p>Testimonials</p>
        <h1>What Our Patients Say</h1>
      </div>

      <div className="row">

        {ReviewData.map((d) => (

          <div className="col-lg-3 col-md-6 mb-4" key={d.id}>

            <div className="review-card">

              <img src={UserPic} alt="User" className="review-img" />

              <h4>{d.name}</h4>

              <h6>{d.address}</h6>

              <p>{d.review}</p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default PatientReview;