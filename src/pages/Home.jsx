import React from "react";
import Slider from "../components/Slider/Slider";
import Facility from "../components/Static/Facility/Facility";
import ShortIntro from "../components/Static/ShortIntro/ShortIntro";
import WhyChoose from "../components/Static/WhyChoose/WhyChoose";
import ContactMassage from "../components/Static/ContactMassage/ContactMassage";
import PatientReview from "../components/Static/PatientReview/PatientReview";

const Home = () => {
  return (
    <>
      {/* Slider */}
      <Slider />

      {/* Facility */}
      <Facility />

      {/* Short Hospital Intro */}
      <ShortIntro />
      {/* why choose page */}
      <WhyChoose/>
      {/* testimonial patient */}
      <PatientReview/>
      {/* contact */}
      <ContactMassage/>
    </>
  );
};

export default Home;