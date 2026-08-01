import "./App.css";
import Navbar from "./components/Layout/Navbar/Navbar";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Footer from "./components/Layout/Footer/Footer.jsx";
import { Routes, Route } from "react-router-dom";
import GallaryPage from "./pages/Gallary/GallaryPage.jsx";
import Register from "./pages/Auth/Register.jsx";
import Login from "./pages/Auth/Login.jsx";
import AllDoctor from "./pages/Doctors/AllDoctors.jsx";
import AllDoctors from "./pages/Doctors/AllDoctors.jsx";
import Appointment from "./pages/Doctors/Appointment.jsx";
import UserProfile from "./pages/User/UserProfile.jsx";
 


function App() {
  return (
    <>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Gallary" element={<GallaryPage />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Doctors" element={<AllDoctors />} />
        <Route path="/Doctors/:id" element={<Appointment />} />
        <Route path="/user/profile" element={<UserProfile />} />

        
      </Routes>
      <Footer/>
      
    </>
  );
}

export default App;