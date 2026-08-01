import React from "react";

const Topbar = () => {
  return (
    <>
      <div className="topbar-container">

        <h6>
          <i className="fa-solid fa-phone-volume"></i>{" "}
          Emergency Call : 8795149326
        </h6>

        <h6>
          <i className="fa-solid fa-clock"></i>{" "}
          10:00 AM TO 10:00 PM
        </h6>

        <h6>
          <i className="fa-solid fa-envelope"></i>{" "}
          nikhilsingh879514@gmail.com
        </h6>
        <h6>
          <i className="fa-solid fa-caret-down"></i>{" "}
          English
        </h6>

      </div>
    </>
  );
};

export default Topbar;