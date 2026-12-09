import "../../css.files/fuelCss/fuelSettings.css";
import { useState } from "react";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import Fuel from "./Fuel";
import EditFuel from "./EditFuel";
import FuelList from "./FuelList";


const FuelSettings = () => {

    const [search, setSearch] = useState("");

    return (
        <>
        <div className="fuel_container">
            <div className="fuel_controller_search">
                <h2>Fuel Settings</h2>
                <input placeholder="Search..." value={search} 
                onChange={(e) => setSearch(e.target.value)}/>
                <div className="fuel_btns">
                    <NavLink to="/admin/carSettings/fuel/fuelList"
                    className={({ isActive }) => isActive ? "setting_btn_Fuel active" : "setting_btn_Fuel"}>Fuel List</NavLink>

                    <NavLink to="/admin/carSettings/fuel/createFuel" 
                    className={({ isActive }) => isActive ? "setting_btn_Fuel active" : "setting_btn_Fuel"}>Create Fuel</NavLink>
                </div>
            </div>

            <div className="fuel_content">
                <Routes>
                  <Route index element={<Navigate to="fuelList" replace />} />
                  <Route path="fuelList" element={ <FuelList search={search}/> }/>
                  <Route path="createFuel" element={ <Fuel />}/> 
                  <Route path="editFuel/:id" element={ <EditFuel /> }/> 
                </Routes>
            </div>
          </div>
        </>
    )
}

export default FuelSettings;