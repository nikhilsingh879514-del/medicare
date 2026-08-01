import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EditUserProfile from "./EditUserProfile"; // Path apne folder ke hisab se change kar lena

const UserProfile = () => {

  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    alert("Logout Successfully");
    navigate("/login");
  };

  return (
    <>
      <div className="container mt-5">

        <h4 className="text-center mb-4">
          Manage Your Account & Appointment
        </h4>

        <div className="row">

          {/* User Image */}
          <div className="col-md-4 text-center">

            <img
              src=" https://static.vecteezy.com/system/resources/thumbnails/019/879/186/small/user-icon-on-transparent-background-free-png.png"
              alt="userPic"
              className="card p-2 mx-auto"
              width="200"
            />

          </div>

          {/* User Details */}
          <div className="col-md-8">

            <div className="card p-4 shadow">

              <h6><strong>Name :</strong></h6>
              <h6><strong>Gender :</strong></h6>
              <h6><strong>DOB :</strong></h6>
              <h6><strong>Email :</strong></h6>
              <h6><strong>Phone :</strong></h6>
              <h6><strong>Address :</strong></h6>

            </div>

            {/* Buttons */}
            <div className="d-flex gap-3 mt-4 flex-wrap">

              <button
                className="btn btn-warning"
                onClick={() => setIsOpen(true)}
              >
                <i className="fa-solid fa-pen-to-square me-2"></i>
                Edit Profile
              </button>

              <button className="btn btn-primary">
                <i className="fa-solid fa-list me-2"></i>
                Appointments
              </button>

              <button
                className="btn btn-danger"
                onClick={handleLogout}
              >
                <i className="fa-solid fa-power-off me-2"></i>
                Logout
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Edit Profile Modal */}
      {isOpen && (
        <EditUserProfile
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      )}
    </>
  );
};

export default UserProfile;