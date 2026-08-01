import React from "react";
import "./Facility.css";
import FacilityData from "./FacilityData.json";

const Facility = () => {
  return (
    <>
      <h1 className="facility-heading">Our Facilities</h1>

      <div className="facility-container">
        {FacilityData.map((item, index) => (
          <div className="facility-card" key={index}>
            <i className={item.icon}></i>
            <h3>{item.title}</h3>
          </div>
        ))}
      </div>
    </>
  );
};

export default Facility;