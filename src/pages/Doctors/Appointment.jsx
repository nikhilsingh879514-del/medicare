import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const Appointment = () => {

  const { state } = useLocation();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {

    if (form.name.trim() === "") {
      alert("Please Enter Patient Name");
      return;
    }

    if (form.phone.trim() === "") {
      alert("Please Enter Phone Number");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      alert("Phone Number must be 10 digits");
      return;
    }

    if (form.date === "") {
      alert("Please Select Appointment Date");
      return;
    }

    alert(
      `Appointment Booked Successfully!\n\nDoctor: ${state?.name}\nPatient: ${form.name}`
    );

    setForm({
      name: "",
      phone: "",
      date: "",
    });
  };

  return (
    <div className="container mt-5 mb-5">

      <div className="card shadow-lg p-5">

        <h2 className="text-center text-primary mb-4">
          Book Appointment
        </h2>

        <hr />

        <h3>{state?.name}</h3>

        <p><strong>Specialist :</strong> {state?.specialist}</p>

        <p><strong>Qualification :</strong> {state?.qualification}</p>

        <p><strong>Experience :</strong> {state?.experience}</p>

        <p><strong>Timing :</strong> {state?.timing}</p>

        <p><strong>Consultation Fee :</strong> {state?.fee}</p>

        <hr />

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="form-control mb-3"
          placeholder="Enter Patient Name"
        />

        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="form-control mb-3"
          placeholder="Enter Mobile Number"
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="form-control mb-4"
        />

        <button
          className="btn btn-success w-100"
          onClick={handleSubmit}
        >
          Confirm Appointment
        </button>

      </div>

    </div>
  );
};

export default Appointment;