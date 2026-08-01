import React from "react";


const LocationMap = () => {
  return (
    <div className="location-map">

      <div className="map-header">
        <h2>📍 Our Location</h2>
        <p>Visit our hospital or contact us anytime.</p>
      </div>

      <div className="map-card">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d57033.53044778984!2d82.76689233862304!3d26.693411499999982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1785393118492!5m2!1sen!2sin"
          title="Hospital Location"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

    </div>
  );
};

export default LocationMap;