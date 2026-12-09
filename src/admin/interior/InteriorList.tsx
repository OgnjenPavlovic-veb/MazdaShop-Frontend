import "../../css.files/interiorCss/interiorList.css";
import { useInteriorStore } from "../../store/interior.store";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface InteriorsListProps {
    search: string;
}

const InteriorList = ({ search }: InteriorsListProps) => {
     
    const { loading, clearErrors, interiorList, interiors, deleteInterior } = useInteriorStore();
    const navigate = useNavigate();

    useEffect(() => {
        const time = setTimeout(() => {
            interiorList({ search });
        }, 400);
        clearErrors();
        return () => clearTimeout(time);
    }, [search]);

    const handleDeleteInterior = async (e: React.FormEvent, interiorId: string) => {
        e.preventDefault();

        const success = await deleteInterior(interiorId);
        if (success) {
            clearErrors();
            interiorList({ search });
            console.log("Interior deleted.");
        }
    }

    return (
        <>
         <div className="interiors_list_wrapper">
            {loading && interiors.length === 0 ? (
         <div className="loading_div_carList">
           <div className="spiner_div"></div>
             <h1>Loading...</h1>
          </div>
        ) : (
           interiors.map((interior) => (
            <div className="interior_box" key={interior._id}>
                <p>Interior Name: <span>{interior.name}</span></p>
                <p>Colors: 
                    <span>{interior.colors.length > 0 ? interior.colors.map((c) => typeof c === "string" ? c : c.name).join(", ") : "No colors"}</span>
                </p>
                <p>Material: <span>{interior.material}</span></p>
                <p>Price: <span>${interior.price}</span></p>

                <div className="interior_box_btns">
                    <button type="button" onClick={() => navigate(`/admin/carSettings/interiors/editInterior/${interior._id}`)}>Edit</button>
                    <button type="button" onClick={(e) => handleDeleteInterior(e, interior._id)}>Delete</button>
                </div>
            </div>
           ))  
        )}    
         </div>
        </>
    )
}

export default InteriorList;