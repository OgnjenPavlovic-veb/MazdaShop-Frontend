import "../../css.files/colorCss/colorSettings.css";
import { useState } from "react";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import Color from "./color";
import ColorList from "./colorList";
import EditColor from "./EditColor";

const ColorSettings = () => {
 
  const [search, setSearch] = useState("");
 
    return (
        <>       
          <div className="colors_container">
            <div className="color_controller_search">
                <h2>Colors Settings</h2>
                <input placeholder="Search..." value={search} 
                onChange={(e) => setSearch(e.target.value)}/>
                <div className="colors_btns">
                    <NavLink to="/admin/carSettings/colors/colorList"
                    className={({ isActive }) => isActive ? "setting_btn_color active" : "setting_btn_color"}>Colors List</NavLink>

                    <NavLink to="/admin/carSettings/colors/createColor" 
                    className={({ isActive }) => isActive ? "setting_btn_color active" : "setting_btn_color"}>Create Color</NavLink>
                </div>
            </div>

            <div className="color_content">
                <Routes>
                  <Route index element={<Navigate to="colorList" replace />} />
                  <Route path="colorList" element={ <ColorList search={search}/> }/>
                  <Route path="createColor" element={ <Color />}/> 
                  <Route path="editColor/:id" element={ <EditColor /> }/> 
                </Routes>
            </div>
          </div>
        </>
    )
}

export default ColorSettings;