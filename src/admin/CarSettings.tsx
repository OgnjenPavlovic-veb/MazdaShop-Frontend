import "../css.files/carSettings.css";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import ColorSettings from "./color/ColorSettings";
import CategorySettings from "./category/CategorySettings";
import WheelsSettings from "./wheels/WheelsSettings";
import InteriorSettings from "./interior/InteriorSettings";
import PackageSettings from "./package/PackageSettings";
import EquipmentSettings from "./equipment/EquipmentSettings";
import FuelSettings from "./fuel/FuelSettings";
import DriveTypeSettings from "./driveType/DrypveTypeSettings";

const CarSettings = () => {

    return (
        <>
         <div className="car_settings_container">
            <div className="admin_tool_list">
                <h3>What would you like to change</h3>
              
              <div className="settings_wrapper">
                <div className="tool_list">
                    <NavLink to="/admin/carSettings/colors"
                    className={({ isActive }) => isActive ? "setting_btn active" : "setting_btn"}>Car Colors</NavLink>
                    
                    <NavLink to="/admin/carSettings/category"
                    className={({ isActive }) => isActive ? "setting_btn active" : "setting_btn"}>Car Categories</NavLink>
                    
                    <NavLink to="/admin/carSettings/package"
                    className={({ isActive }) => isActive ? "setting_btn active" : "setting_btn"}>Equipment package</NavLink>

                    <NavLink to="/admin/carSettings/equipment"
                    className={({ isActive }) => isActive ? "setting_btn active" : "setting_btn"}>Equipment</NavLink>
                    
                    <NavLink to="/admin/carSettings/interiors"
                    className={({ isActive }) => isActive ? "setting_btn active" : "setting_btn"}>Interiors</NavLink>
                    
                    <NavLink to="/admin/carSettings/wheels"
                    className={({ isActive }) => isActive ? "setting_btn active" : "setting_btn"}>Wheels</NavLink>

                    <NavLink to="/admin/carSettings/fuel"
                    className={({ isActive }) => isActive ? "setting_btn active" : "setting_btn"}>Fuel</NavLink>

                    <NavLink to="/admin/carSettings/driveType"
                    className={({ isActive }) => isActive ? "setting_btn active" : "setting_btn"}>Drive Type</NavLink>
                </div>

                <div className="admin_settings_content">
                    <Routes>
                        <Route index element={<Navigate to="colors/*" replace />} />
                        <Route path="colors/*" element={ <ColorSettings /> }/>
                        <Route path="category/*" element={ <CategorySettings /> }/>  
                        <Route path="package/*" element={ <PackageSettings /> }/> 
                        <Route path="interiors/*" element={ <InteriorSettings /> }/> 
                        <Route path="wheels/*" element={ <WheelsSettings /> }/> 
                        <Route path="equipment/*" element={ <EquipmentSettings /> }/>
                        <Route path="fuel/*" element={ <FuelSettings /> } />
                        <Route path="driveType/*" element={ <DriveTypeSettings /> } />
                    </Routes>
                </div>
               </div>
            </div>
         </div>
        </>
    )
}

export default CarSettings;