import "../../css.files/categoryCss/category.css";
import { useCategoryStore } from "../../store/category.store";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Category = () => {
    const navigate = useNavigate();
    const { loading, error, clearErrors, createCategory } = useCategoryStore();

    const [name, setName] = useState("");

    useEffect(() => {
        clearErrors();
    }, []);

    const handleCreateCategory = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await createCategory({ name });
        if (success) {
            setName("");
            clearErrors();
            navigate("/admin/carSettings/category/categoryList");
            console.log("Category created.");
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
           <div className="create_category_container">
             <div className="create_category_header">
              <h2>Create Category</h2>
                 <button className="back_category_btn" onClick={() => navigate("/admin/carSettings/category/categoryList")}>
                     <ArrowLeft size={18} />
                 </button>
               </div>
               {error && ( <p className="category_form">{error}</p>)}
               <form className="create_category_form" onSubmit={handleCreateCategory}>
                  <label className="category_form_label">Category name
                    <input type="text" placeholder="SUV" value={name}
                    onChange={(e) => setName(e.target.value)}/>
                  </label>
                  <div className="button_create_category_form">
                      <button className="create_category_btn" type="submit">Create</button>
                  </div>
                </form> 
           </div>
        )}   
        </>
    )
}

export default Category;