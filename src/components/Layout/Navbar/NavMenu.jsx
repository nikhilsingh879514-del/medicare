import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';
const NavMenu = () => {
  const [user,setUser] = useState(true);
  return (
    <>
   <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
       
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link active" aria-current="page" to="/">Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/about">about</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/Doctors">Doctors</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/Gallary">Gallary</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/Contact">Contact</NavLink>
        </li>
         
      </ul>
      <form className="d-flex" role="search">
        
        <button className="btn btn-outline-success" type="submit">Book a appointment</button>
      </form>
      {/* login user */}
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
      {user ?
       (<li className="nav-item">
          <NavLink className="nav-link" to="/user/profile">My Account</NavLink>
        </li>)
        :(
        <li className="nav-item">
          <NavLink className="nav-link" to="/Login">LOGIN</NavLink>
        </li>)
    }
      </ul>
    </div>
  </div>
</nav>

    </>
  );
};

export default NavMenu;