import "../../css.files/categoryCss/categorySettings.css";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import Category from "./Category";
import CategoryList from "./CategoryList";
import EditCategory from "./EditCategory";
import { useState } from "react";

const CategorySettings = () => {

    const [search, setSearch] = useState("");

    return (
        <>
        <div className="category_container">
            <div className="category_search_header">
                <h2>Category Settings</h2>
                <input type="text" placeholder="Search..." value={search}
                onChange={(e) => setSearch(e.target.value)}/> 
                <div className="category_btns">
                    <NavLink to="/admin/carSettings/category/categoryList"
                    className={({ isActive }) => isActive ? "setting_btn_category active" : "setting_btn_category"}>Category List</NavLink>

                    <NavLink to="/admin/carSettings/category/createCategory" 
                    className={({ isActive }) => isActive ? "setting_btn_category active" : "setting_btn_category"}>Create Category</NavLink>
                </div>
            </div>

            <div className="category_content">
                <Routes>
                    <Route index element={<Navigate to="categoryList" replace />} />
                    <Route path="categoryList" element={ <CategoryList search={search}/> }/>
                    <Route path="createCategory" element={ <Category /> }/>
                    <Route path="editCategory/:id" element={ <EditCategory /> }/>
                </Routes>
            </div>
        </div>
        </>
    )
}

export default CategorySettings;