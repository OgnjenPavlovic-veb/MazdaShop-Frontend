import "../../css.files/packageCss/packageSettings.css";
import { useState } from "react";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import Package from "./Package";
import PackageList from "./PackageList";
import EditPackage from "./EditPackage";


const PackageSettings = () => {

    const [search, setSearch] = useState("");

    return (
        <>
         <div className="package_container">
            <div className="package_controller_search">
                <h2>Package Settings</h2>
                <input type="text" placeholder="Search..." value={search}
                onChange={(e) => setSearch(e.target.value)}/>
                <div className="package_btns">
                    <NavLink to="/admin/carSettings/package/packageList"
                    className={({ isActive }) => isActive ? "settings_btn_package active" : "settings_btn_package"}>Package List</NavLink>

                    <NavLink to="/admin/carSettings/package/createPackage"
                    className={({ isActive }) => isActive ? "settings_btn_package active" : "settings_btn_package"}>Create Package</NavLink>
                </div>
            </div>

            <div className="package_content">
                <Routes>
                    <Route index element={ <Navigate to="packageList" replace/> }/>
                    <Route path="packageList" element={ <PackageList  search={search} />}/>
                    <Route path="createPackage" element={ <Package /> }/>
                    <Route path="editPackage/:id" element={ <EditPackage/> }/>
                </Routes>
            </div>
         </div>
        </>
    )
}

export default PackageSettings;