import "../../css.files/dealershipCss/dealershipSettings.css";
import { useEffect, useState } from "react";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import Dealership from "./Dealership";
import DealershipList from "./DealershipList";
import EditDealership from "./EditDealership";
import { useShopStore } from "../../store/dealership.store";

const DealershipSettings = () => {
   
    const { clearErrors } = useShopStore();
    const [search, setSearch] = useState("");

    useEffect(() => {
        clearErrors();
    }, []);

    return (
        <>
           <div className="dealership_container_settings">
           
            <div className="search_filters_container">
            <h2>Dealership Settings</h2>
            <input type="text" placeholder="Search..." value={search}
            onChange={(e) => setSearch(e.target.value)}/>

            <div className="dealership_btns">
                <NavLink to="/admin/dealershipSettings/dealershipList"
                    className={({ isActive }) => isActive ? "setting_btn_dealership active" : "setting_btn_dealership"}>Dealership List</NavLink>

                    <NavLink to="/admin/dealershipSettings/createDealership" 
                    className={({ isActive }) => isActive ? "setting_btn_dealership active" : "setting_btn_dealership"}>Create Dealership</NavLink>
            </div>
            </div>


            <div className="dealership_content">
                <Routes>
                    <Route index element={ <Navigate to="dealershipList" replace/> }/>
                    <Route path="dealershipList" element={ <DealershipList search={search}/> }/>
                    <Route path="createDealership" element={ <Dealership /> }/>
                    <Route path="editDealership/:id" element={ <EditDealership /> }/>
                </Routes>
            </div>
           </div>  
        </>
    )
}

export default DealershipSettings;