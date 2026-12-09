import "../../css.files/driveTypeCss/driveTypeSettings.css";
import { useState } from "react";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import DriveType from "./DriveType";
import DriveTypeList from "./DriveTypeList";
import EditDriveType from "./EditDriveType";

const DriveTypeSettings = () => {

    const [search, setSearch] = useState("");

    return (
        <>
        <div className="driveType_container">
            <div className="driveType_controller_search">
                <h2>Drive Type Settings</h2>
                <input placeholder="Search..." value={search} 
                onChange={(e) => setSearch(e.target.value)}/>
                <div className="driveType_btns">
                    <NavLink to="/admin/carSettings/driveType/driveTypeList"
                    className={({ isActive }) => isActive ? "setting_btn_driveType active" : "setting_btn_driveType"}>Drive Type List</NavLink>

                    <NavLink to="/admin/carSettings/driveType/createDriveType" 
                    className={({ isActive }) => isActive ? "setting_btn_driveType active" : "setting_btn_driveType"}>Create Drive Type</NavLink>
                </div>
            </div>

            <div className="driveType_content">
                <Routes>
                  <Route index element={<Navigate to="driveTypeList" replace />} />
                  <Route path="driveTypeList" element={ <DriveTypeList search={search}/> }/>
                  <Route path="createDriveType" element={ <DriveType />}/> 
                  <Route path="editDriveType/:id" element={ <EditDriveType /> }/> 
                </Routes>
            </div>
          </div>
        </>
    )
}

export default DriveTypeSettings;