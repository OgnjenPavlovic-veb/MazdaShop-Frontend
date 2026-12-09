import "../../css.files/categoryCss/editCategory.css";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCategoryStore } from "../../store/category.store";


const EditCategory = () => {
     const navigate = useNavigate();
     const { id } = useParams();
     const { loading, error, editCategory, categories: categoryList, clearErrors } = useCategoryStore();

     const [name, setName] = useState("");
     const category = Array.isArray(categoryList) ? categoryList.find((c) => c._id === id) : undefined;

     useEffect(() => {
       clearErrors();
     }, [id, clearErrors]);
     
     useEffect(() => {
        if (!category) return;
        setName(category.name);
        clearErrors();
     }, [category]);

     const handleupdateCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!category) return;

        const success = await editCategory(category._id, { name });
        if (success) {
            setName(category.name);
            clearErrors();
            navigate("/admin/carSettings/category/categoryList");
            console.log("Category updated.");
        }
     }

    return (
        <>
        {loading ? (
         <div className="loading_div_carList">
           <div className="spiner_div"></div>
             <h1>Loading...</h1>
          </div>
        ) : (
         <div className="edit_category_form">
            <div className="update_category_header">
              <h2>Update Category</h2>
                <button className="back_category_btn" onClick={() => navigate("/admin/carSettings/category/categoryList")}>
                 <ArrowLeft size={18} />
                </button>
            </div>
            {error && ( <p className="category_form">{error}</p>)}
            <form className="update_category_form" onSubmit={handleupdateCategory}>
                <label className="category_update_form_label">Category name
                    <input type="text" placeholder="SUV" value={name}
                    onChange={(e) => setName(e.target.value)}/>
                </label>
                <div className="button_update_category_form">
                    <button type="submit" className="update_category_btn">Update</button>
                </div>
            </form>
         </div>
        )}    
        </>
    )
}

export default EditCategory;