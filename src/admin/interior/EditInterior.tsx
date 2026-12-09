import "../../css.files/interiorCss/editInterior.css";
import React, { useState, useEffect } from "react";
import { useInteriorStore } from "../../store/interior.store";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useColorSore } from "../../store/color.store";
import { ArrowLeft } from "lucide-react";
import Select from "react-select";

const EditInterior = () => {
  
    const navigate = useNavigate();
    const { id } = useParams();
    const { colors, colorList } = useColorSore();
    const { loading, error, clearErrors, ediiInterior, interiors: interiorList } = useInteriorStore();

    const interior = Array.isArray(interiorList) ? interiorList.find((i) => i._id === id) : undefined;

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [color, setColor] = useState<string[]>([]);
    const [material, setMaterial] = useState("");

    useEffect(() => {
        clearErrors();
        colorList({ search: "" });
    }, [id, clearErrors]);

    useEffect(() => {
        if (!interior) return;

        setName(interior.name);
        setPrice(String(interior.price));
        setMaterial(interior.material);
        const colorsSource = interior.colors
        const extractedColorIds = Array.isArray(colorsSource) ? colorsSource.map((c: any) => typeof c === "string"
        ? c : c._id) : [];
        setColor(extractedColorIds);
    }, [interior]);

    const colorsOptions = colors.map((item) => ({
        value: item._id,
        label: `${item.name} - ${item.price}`
    }));

    const handleUpdateInterior = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!interior) return;

        const success = await ediiInterior(interior._id, {
            name, price: Number(price), material, colors: color
        });

        if (success) { 
            clearErrors();
            navigate("/admin/carSettings/interiors/interiorsList");
            console.log("Interior updated.");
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
            <div className="edit_interior_form">
                <div className="update_interior_header">
                    <h2>Update Interior</h2>
                    <button className="back_interior_btn" onClick={() => navigate("/admin/carSettings/interiors/interiorsList")}>
                        <ArrowLeft size={18} />
                    </button>
                </div>

                {error && <p className="color_form">{error}</p>}
                <form className="update_interior_from" onSubmit={handleUpdateInterior}>
                    <label className="update_form_interior_label">Interior Name
                    <input type="text" placeholder="Base interior" value={name}
                    onChange={(e) => setName(e.target.value)}/>
                    </label>
                    <label className="update_form_interior_label">Price
                        <input type="number" placeholder="750" value={price}
                        onChange={(e) => setPrice(e.target.value)}/>
                    </label>
                    <label className="update_form_interior_label">Interior Material
                        <input type="text" placeholder="Leather" value={material} 
                        onChange={(e) => setMaterial(e.target.value)}/>
                    </label>

                    <div className="selected_interior_color">
                        <label>Color</label>
                        <Select options={colorsOptions} isMulti className="interior_update_select"
                        value={colorsOptions.filter((option) => color.includes(option.value))}
                        onChange={(color) => setColor(color ? color.map((c) => c.value) : [])}
                        isClearable placeholder="Select color..."/>
                    </div>
                     <div className="button_update_interior_form">
                        <button type="submit" className="update_interior_btn">Update</button>
                    </div>
                </form>
            </div>
        )}    
        </>
    )
}

export default EditInterior;