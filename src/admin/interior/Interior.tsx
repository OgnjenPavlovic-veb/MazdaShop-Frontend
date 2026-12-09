import "../../css.files/interiorCss/interior.css";
import React, { useState, useEffect } from "react";
import { useInteriorStore } from "../../store/interior.store";
import { useNavigate } from "react-router-dom";
import { useColorSore } from "../../store/color.store";
import { ArrowLeft } from "lucide-react";
import Select from "react-select";


const Interior = () => {

    const navigate = useNavigate();
    const { loading, error, clearErrors, createInterior } = useInteriorStore();
    const { colors, colorList } = useColorSore();

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [color, setColor] = useState<string[]>([]);
    const [material, setMaterial] = useState("");

    useEffect(() => {
        clearErrors();
        colorList({ search: "" });
    }, []);

    const colorsOptions = colors.map((item) => ({
        value: item._id,
        label: `${item.name} - ${item.price}`
    }));


    const handleCreateInterior = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await createInterior({
            name, price: Number(price), colors: color, material
        });

        if (success) {
            setName("");
            setPrice("");
            setColor([]);
            setMaterial("");
            clearErrors();
            navigate("/admin/carSettings/interiors/interiorsList");
            console.log("Interior created.");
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
          <div className="create_interior_container">
            <div className="create_interior_header">
              <h2>Create Color</h2>
              <button className="back_interior_btn" onClick={() => navigate("/admin/carSettings/interiors/interiorsList")}>
                <ArrowLeft size={18} />
              </button>
            </div>

            {error && <p className="interior_form">{error}</p>}
            <form className="create_interior_form" onSubmit={handleCreateInterior}>
                <label className="create_form_interior_label">Interior Name
                    <input type="text" placeholder="Base interior" value={name}
                    onChange={(e) => setName(e.target.value)}/>
                </label>
                <label className="create_form_interior_label">Price
                    <input type="number" placeholder="750" value={price}
                    onChange={(e) => setPrice(e.target.value)}/>
                </label>
                <label className="create_form_interior_label">Interior Material
                    <input type="text" placeholder="Leather" value={material} 
                    onChange={(e) => setMaterial(e.target.value)}/>
                </label>

                <div className="selected_interior_color">
                    <label>Color</label>
                    <Select options={colorsOptions} isMulti className="interior_create_select"
                    onChange={(color) => setColor(color ? color.map((c) => c.value) : [])}
                    isClearable placeholder="Select color..."/>
                </div>
                <div className="button_create_interior_form">
                    <button type="submit" className="create_interior_btn">Create</button>
                </div>
            </form>
          </div>
        )}    
        </>
    )
}

export default Interior;