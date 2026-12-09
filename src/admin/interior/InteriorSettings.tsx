import "../../css.files/interiorCss/interiorSettings.css";
import { useState } from "react";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import Interior from "./Interior";
import InteriorList from "./InteriorList";
import EditInterior from "./EditInterior";


const InteriorSettings = () => {

    const [search, setSearch] = useState("");

    return (
        <>
        <div className="interiors_container">
             <div className="interiors_controller_search">
                <h2>Interior Settings</h2>
                <input type="text" placeholder="Search..." value={search}
                onChange={(e) => setSearch(e.target.value)}/>
                <div className="interiors_btns">
                    <NavLink to="/admin/carSettings/interiors/interiorsList"
                    className={({ isActive }) => isActive ? "setting_btn_interior active" : "setting_btn_interior"}>Interior List</NavLink>

                    <NavLink to="/admin/carSettings/interiors/createInterior"
                    className={({ isActive }) => isActive ? "setting_btn_interior active" : "setting_btn_interior"}>Create Interior</NavLink>
                </div>
             </div>

             <div className="interior_content">
                <Routes>
                    <Route index element={ <Navigate to="interiorsList" replace /> }/>
                    <Route path="interiorsList" element={ <InteriorList search={search}/> }/>
                    <Route path="createInterior" element={ <Interior /> }/>
                    <Route path="editInterior/:id" element={ <EditInterior /> }/>
                </Routes>
             </div>
        </div>
        </>
    )
}

export default InteriorSettings;