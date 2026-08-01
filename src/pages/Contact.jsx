import React from "react";
import ContactMassage from "../components/Static/ContactMassage/ContactMassage";

const Contact = () => {
  return (
    <>
      <div className="d-flex mt-5 justify-content-center">

        <h6>
          <i className="fa-solid fa-phone-volume ms-3"></i>
          {" "}Emergency Call : 8795149326
        </h6>

        <h6>
          <i className="fa-solid fa-clock ms-3"></i>
          {" "}10:00 AM TO 10:00 PM
        </h6>

        <h6>
          <i className="fa-solid fa-envelope ms-3"></i>
          {" "}nikhilsingh879514@gmail.com
        </h6>

      </div>

      <ContactMassage />
    </>
  );
};

export default Contact;