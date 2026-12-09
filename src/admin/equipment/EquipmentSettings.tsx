import "../../css.files/equipmentCss/equipmentSettings.css";
import { useState } from "react";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import Equipment from "./Equipment";
import EquipmentList from "./EquipmentList";
import EditEquipment from "./EditEquipment";

const EquipmentSettings = () => {

    const [search, setSearch] = useState("");
 
    return (
        <>
         <div className="equipment_container">
            <div className="equipment_controller_search">
                <h2>Equipment Settings</h2>
                <input type="text" placeholder="Search..." value={search}
                onChange={(e) => setSearch(e.target.value)}/>
                <div className="equipment_btns">
                    <NavLink to="/admin/carSettings/equipment/equipmentList"
                    className={({ isActive }) => isActive ? "setting_btn_equipment active" : "setting_btn_equipment"}>Equipment List</NavLink>

                    <NavLink to="/admin/carSettings/equipment/createEquipment"
                    className={({ isActive }) => isActive ? "setting_btn_equipment active" : "setting_btn_equipment"}>Create Equipment</NavLink>
                </div>
            </div>

            <div className="equipment_content">
                <Routes>
                    <Route index element={<Navigate to="equipmentList" replace/>}/>
                    <Route path="equipmentList" element={ <EquipmentList search={search}/> }/>
                    <Route path="createEquipment" element={ <Equipment /> }/>
                    <Route path="editEquipment/:id" element={<EditEquipment />}/>
                </Routes>
            </div>
         </div>
        </>
    )
}

export default EquipmentSettings;