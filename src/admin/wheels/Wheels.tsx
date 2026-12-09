import "../../css.files/wheelsCss/wheels.css";
import { useWheelsStore } from "../../store/wheels.store";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


const Wheels = () => {

    const { loading, error, createWheels, clearErrors } = useWheelsStore();
    const [name, setName] = useState("");
    const [size, setSize] = useState("");
    const [price, setPrice] = useState("");
    const [brand, setBrand] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        clearErrors();
    }, []);

    const handleCreateWheels = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await createWheels({
            name, size: Number(size), price: Number(price), brand
        });
        if (success) {
            clearErrors();
            setName("");
            setPrice("");
            setBrand("");
            setSize("");
            navigate("/admin/carSettings/wheels/wheelsList");
            console.log("Wheels created.");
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
           <div className="create_wheels_container">
            <div className="create_wheels_header">
                <h2>Create Wheels</h2>
             <button className="back_wheels_btn" onClick={() => navigate("/admin/carSettings/wheels/wheelsList")}>
               <ArrowLeft size={18} />
              </button>
             </div>

           {error && <p className="color_form">{error}</p>}
           <form className="create_wheels_form" onSubmit={handleCreateWheels}>
            <label>Wheels Name
                <input type="text" placeholder="Tigar Wheels" value={name}
                onChange={(e) => setName(e.target.value)}/>
            </label>
            <label>Wheels Size
                <input type="number" placeholder="16" value={size}
                onChange={(e) => setSize(e.target.value)}/>
            </label>
            <label>Wheels Brand
                <input type="text" placeholder="Tigar" value={brand}
                onChange={(e) => setBrand(e.target.value)}/>
            </label>
            <label>Price
                <input type="number" placeholder="200" value={price}
                onChange={(e) => setPrice(e.target.value)}/>
            </label>
            <div className="button_create_wheels_form">
                <button type="submit" className="create_wheels_btn">Create</button>
            </div>
           </form>
           </div>
        )}    
        </>
    )
}

export default Wheels;