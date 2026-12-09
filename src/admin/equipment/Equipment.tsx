import "../../css.files/equipmentCss/equipment.css";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useEquipmentStore } from "../../store/equipment.store";

const Equipment = () => {
 
    const { loading, clearErrors, createEquipment, error } = useEquipmentStore();
    const navigate = useNavigate();

    const [name, setNmae] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");

    useEffect(() => {
        clearErrors();
    }, []);

    const handleCreateEquipment = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await createEquipment({
            name, description, price: Number(price)
        });
        if (success) {
            setNmae("");
            setDescription("");
            setPrice("");
            clearErrors();
            navigate("/admin/carSettings/equipment/equipmentList");
            console.log("Equipment created.");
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
          <div className="create_equipment_container">
            <div className="create_equipment_header">
               <h2>Create Equipment</h2>
               <button className="back_equipment_btn" onClick={() => navigate("/admin/carSettings/equipment/equipmentList")}>
                <ArrowLeft size={18} />
              </button>
           </div>

           {error && <p className="equipment_form">{error}</p>}
           <form className="create_equipment_form" onSubmit={handleCreateEquipment}>
            <label className="equipment_form_label">Equipment Nmae
                <input type="text" placeholder="Armrest" value={name}
                onChange={(e) => setNmae(e.target.value)}/>
            </label>
            <label className="equipment_form_label">Description: 
                <textarea rows={4} value={description} 
                onChange={(e) => setDescription(e.target.value)}/>
            </label>
            <label className="equipment_form_label">Price: 
                <input type="number" value={price} placeholder="350"
                onChange={(e) => setPrice(e.target.value)}/>
            </label>
              <div className="button_create_equipment_form">
                    <button type="submit" className="create_equipment_btn">Create</button>
                </div>  
           </form>
          </div>
        )}    
        </>
    )
}

export default Equipment;