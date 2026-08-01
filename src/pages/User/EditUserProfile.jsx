import React, { useState } from "react";

const EditUserProfile = ({ isOpen, setIsOpen }) => {

  const [user, setUser] = useState({
    name: "",
    gender: "",
    dob: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {

    if (
      !user.name ||
      !user.gender ||
      !user.dob ||
      !user.email ||
      !user.phone ||
      !user.address
    ) {
      alert("Please fill all fields.");
      return;
    }

    localStorage.setItem("profile", JSON.stringify(user));

    alert("Profile Updated Successfully");

    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal fade show"
      style={{
        display: "block",
        background: "rgba(0,0,0,.6)",
      }}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">

        <div className="modal-content">

          <div className="modal-header">

            <h3>Edit Profile</h3>

            <button
              className="btn-close"
              onClick={() => setIsOpen(false)}
            ></button>

          </div>

          <div className="modal-body">

            <div className="row">

              <div className="col-md-6 mb-3">

                <label>Name</label>

                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label>Gender</label>

                <select
                  className="form-select"
                  name="gender"
                  value={user.gender}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>

              </div>

              <div className="col-md-6 mb-3">

                <label>Date of Birth</label>

                <input
                  type="date"
                  className="form-control"
                  name="dob"
                  value={user.dob}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label>Email</label>

                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label>Phone</label>

                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  value={user.phone}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label>Address</label>

                <input
                  type="text"
                  className="form-control"
                  name="address"
                  value={user.address}
                  onChange={handleChange}
                />

              </div>

            </div>

          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              onClick={() => setIsOpen(false)}
            >
              Close
            </button>

            <button
              className="btn btn-success"
              onClick={handleSave}
            >
              Save Changes
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default EditUserProfile;