import React, { useEffect, useState } from "react";
import "../../css.files/colorCss/color.css";
import { useColorSore } from "../../store/color.store";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Color = () => {
 
    const { loading, createColor, error, clearErrors } = useColorSore();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    useEffect(() => {
       clearErrors();
    },[]);

    const handleCreateColor = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await createColor({ name, price: Number(price) });
        if (success) {
            clearErrors();
            setName("");
            setPrice("");
            console.log("Color created.");
            navigate("/admin/carSettings/colors/colorList");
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
        <div className="create_color_container">
            <div className="create_color_header">
            <h2>Create Color</h2>
            <button className="back_color_btn" onClick={() => navigate("/admin/carSettings/colors/colorList")}>
                    <ArrowLeft size={18} />
                </button>
            </div>
            {error && <p className="color_form">{error}</p>}
            <form className="create_color_form" onSubmit={handleCreateColor}>
                <label className="color_form_label">Color name
                    <input type="text" placeholder="Red / Blue / Black / Green" value={name}
                    onChange={(e) => setName(e.target.value)}/>   
                </label>

                <label className="color_form_label">Color price
                    <input type="number" placeholder="$300" value={price} 
                    onChange={(e) => setPrice(e.target.value)}/>
                </label>
                <div className="button_create_color_form">
                    <button type="submit" className="create_color_btn">Create</button>
                </div>
            </form>
        </div>
        )}
        </>
    )
}

export default Color;