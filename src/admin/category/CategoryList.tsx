import "../../css.files/categoryCss/categoryList.css";
import { useCategoryStore } from "../../store/category.store";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface CategoryListProps {
    search: string;
}

const CategoryList = ({ search }: CategoryListProps) => {
    const navigate = useNavigate();
    const { loading, categoryList, deleteCategory, categories, clearErrors } = useCategoryStore(); 
    
    useEffect(() => {
        const time = setTimeout(() => {
            categoryList({ search });
        }, 400);
        clearErrors();
        return () => clearTimeout(time);
    }, [search]);

    const handleDeleteCategory = async (e: React.FormEvent, categoryId: string) => {
        e.preventDefault();
        
        const success = await deleteCategory(categoryId);
        if (success) {
            clearErrors();
            categoryList({ search });
            console.log("Category deleted.");
        }
    }

    return (
        <>
         <div className="category_list_wrapper">
            {loading && categories.length === 0 ? (
              <div className="loading_div_carList">
                <div className="spiner_div"></div>
                    <h1>Loading...</h1>
                </div>
            ) : (
                categories.map((category) => (
                    <div className="category_box" key={category._id}>
                        <p>{category.name}</p>
                        <div className="category_box_btns">
                            <button className="edit_btn" onClick={() => navigate(`/admin/carSettings/category/editCategory/${category._id}`)}>Edit</button>
                            <button className="delete_btn" onClick={(e) => handleDeleteCategory(e, category._id)}>Delete</button>
                        </div>
                    </div>
                ))
            )}
         </div>
        </>
    )
}

export default CategoryList;