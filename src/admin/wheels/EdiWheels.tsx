import "../../css.files/wheelsCss/editWheels.css";
import { useWheelsStore } from "../../store/wheels.store";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";


const EditWheels = () => {
     const { id } = useParams();
     const navigate = useNavigate();
     const {loading, error, clearErrors, editWheels, carWheels: wheelsList } = useWheelsStore();
     const wheels = Array.isArray(wheelsList) ? wheelsList.find((w) => w._id === id) : undefined;
     
     const [name, setName] = useState("");
     const [size, setSize] = useState("");
     const [price, setPrice] = useState("");
     const [brand, setBrand] = useState("");

     useEffect(() => {
       clearErrors();
     }, [id, clearErrors]);

     useEffect(() => {
        if (!wheels) return;

        setName(wheels.name);
        setBrand(wheels.brand);
        setPrice(String(wheels.price));
        setSize(String(wheels.size));
        clearErrors();
     }, [wheels]);

     const handleUpdateWheels = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!wheels) return;

        const success = await editWheels(wheels._id, {
            name, size: Number(size), brand, price: Number(price)
        });
        if (success) {
            clearErrors();
            setName(wheels.name);
            setBrand(wheels.brand);
            setPrice(String(wheels.price));
            setSize(String(wheels.size));
            navigate("/admin/carSettings/wheels/wheelsList");
            console.log("Wheels updated.");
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
          <div className="edit_wheels_form">
            <div className="update_wheels_header">
             <h2>Update Wheels</h2>
             <button className="back_wheels_btn" onClick={() => navigate("/admin/carSettings/wheels/wheelsList")}>
              <ArrowLeft size={18} />
             </button>
          </div>
            {error && <p className="wheels_form">{error}</p>} 
            <form className="update_wheels_form" onSubmit={handleUpdateWheels}>
                <label className="wheels_update_form_label">Wheels Name
                    <input type="text" placeholder="Tigar Wheels" value={name}
                    onChange={(e) => setName(e.target.value)}/>
                </label>
                <label className="wheels_update_form_label">Wheels Size
                    <input type="number" placeholder="16" value={size}
                    onChange={(e) => setSize(e.target.value)}/>
                </label>
                <label className="wheels_update_form_label">Wheels Brand
                    <input type="text" placeholder="Tigar" value={brand}
                    onChange={(e) => setBrand(e.target.value)}/>
                </label>
                <label className="wheels_update_form_label">Price
                    <input type="number" placeholder="200" value={price}
                    onChange={(e) => setPrice(e.target.value)}/>
                </label>
                <div className="button_update_wheels_form">
                    <button type="submit" className="update_wheels_btn">Update</button>
                </div>
            </form>
            </div>
        )}   
        </>
    )
}

export default EditWheels;