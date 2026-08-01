import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaCalendarAlt,
  FaUserMd,
  FaCommentDots,
} from "react-icons/fa";

const MassageForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    doctor: "",
    date: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Your Message has been Sent Successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      doctor: "",
      date: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="massage-container">

      <div className="form-top">
        <h1>Contact Our Experts</h1>
        <p>
          We'd love to hear from you. Fill out the form and our team will
          contact you shortly.
        </p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="row">

          <div className="input-box">
            <FaUser className="icon"/>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <FaEnvelope className="icon"/>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

        </div>

        <div className="row">

          <div className="input-box">
            <FaPhoneAlt className="icon"/>
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="input-box">
            <FaCalendarAlt className="icon"/>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="row">

          <div className="input-box">
            <FaUserMd className="icon"/>
            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
            >
              <option value="">Select Doctor</option>
              <option>Dr. Vishal Singh</option>
              <option>Dr. Neha Singh</option>
              <option>Dr. papu Singh</option>
              <option>Dr. Ram Pratap Singh</option>
            </select>
          </div>

          <div className="input-box">
            <FaCommentDots className="icon"/>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="input-box textarea-box">
          <FaCommentDots className="icon"/>
          <textarea
            rows="6"
            name="message"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </div>

        <button type="submit" className="send-btn">
          Send Message →
        </button>

      </form>

    </div>
  );
};

export default MassageForm;