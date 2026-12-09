import "../../css.files/wheelsCss/wheelsSettings.css";
import { useState } from "react";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import Wheels from "./Wheels";
import EditWheels from "./EdiWheels";
import WheelsList from "./WheelsList";

const WheelsSettings = () => {

    const [search, setSearch] = useState("");

    return (
        <>
        <div className="wheels_container">
            <div className="wheels_controller_search">
                <h2>Wheels Setting</h2>
                <input type="text" placeholder="Search..." value={search} 
                onChange={(e) => setSearch(e.target.value)}/>
                <div className="wheels_btns">
                    <NavLink to="/admin/carSettings/wheels/wheelsList" 
                    className={({ isActive }) => isActive ? "active wheels_settings_btn" : "wheels_settings_btn"}>Wheels List</NavLink>

                    <NavLink to="/admin/carSettings/wheels/createWheels"
                    className={({ isActive }) => isActive ? "active wheels_settings_btn" : "wheels_settings_btn"}>Create Wheels</NavLink>
                </div>
            </div>

            <div className="wheels_content">
                <Routes>
                    <Route index element={<Navigate to="wheelsList" replace />} />
                    <Route path="wheelsList" element={<WheelsList search={search}/>}/>
                    <Route path="createWheels" element={<Wheels />}/>
                    <Route path="editWheels/:id" element={<EditWheels />}/>
                </Routes>
            </div>
        </div>
        </>
    )
}

export default WheelsSettings;