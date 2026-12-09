import "../css.files/salonSettingsCss/salonSettings.css";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import HeroSection from "./heroSection/HeroSection";
import EditHero from "./heroSection/EditHero";

const SalonSettings = () => {


    return (
       <>
        <div className="salon_settings_container">
          <div className="salon_settings_header">
            <h3>Edit Mazda Shop</h3>
            <div className="tool_list">
                <NavLink to="/admin/SalonSettings/hero" 
                className={({ isActive }) => isActive ? "setting_btn active" : "setting_btn"}>Hero Section</NavLink>

                <NavLink to="/admin/SalonSettings/editHero" 
                className={({ isActive }) => isActive ? "setting_btn active" : "setting_btn"}>Edit Hero Section</NavLink>
            </div>
          </div>

          <div className="salon_settings_content">
              <Routes>
                <Route index element={ <Navigate to="hero/*" replace/> }/>
                <Route path="hero/*" element={ <HeroSection /> }/>
                <Route path="editHero/*" element={ <EditHero /> }/>
              </Routes>
          </div>
         </div>  
       </>
    )
}

export default SalonSettings;