import "../../css.files/colorCss/editColor.css";
import { useColorSore } from "../../store/color.store";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const EditColor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { loading, error, editColor, clearErrors, colors: colorList } = useColorSore();

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const color = Array.isArray(colorList) ? colorList.find((c) => c._id === id) : undefined;

    useEffect(() => {
        clearErrors();
    }, [id, clearErrors]);

    useEffect(() => {
        if (!color) return;
        clearErrors();
        setName(color.name);
        setPrice(String(color.price));
    }, [color]);

    const handleUpdateColor = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!color) return;

        const success = await editColor(color._id, { name, price: Number(price) });
        if (success) {
            clearErrors();
            setName(color.name);
            setPrice(String(color.price));
            navigate("/admin/carSettings/colors/colorList")
            console.log("Color updated.");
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
            <div className="edit_color_form">
             <div className="update_color_header">
                <h2>Update Color</h2>
                <button className="back_color_btn" onClick={() => navigate("/admin/carSettings/colors/colorList")}>
                        <ArrowLeft size={18} />
                    </button>
            </div>
               {error && <p className="color_form">{error}</p>}
               <form className="update_color_form" onSubmit={handleUpdateColor}>
                  <label className="color_update_form_label">Color name
                    <input type="text" placeholder="Red / Blue / Black / Green" value={name}
                    onChange={(e) => setName(e.target.value)}/>   
                </label>

                <label className="color_update_form_label">Color price
                    <input type="number" placeholder="$300" value={price} 
                    onChange={(e) => setPrice(e.target.value)}/>
                </label>
                <div className="button_update_color_form">
                    <button type="submit" className="update_color_btn">Update</button>
                </div>
               </form>
            </div>
        )}
        </>
    )
}

export default EditColor;