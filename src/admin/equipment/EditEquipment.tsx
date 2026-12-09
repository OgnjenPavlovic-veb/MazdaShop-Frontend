import "../../css.files/equipmentCss/editEquipment.css";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEquipmentStore } from "../../store/equipment.store";


const EditEquipment = () => {
    
    const navigate = useNavigate();
    const { id } = useParams();
    const { loading, error, clearErrors, editEquipment, equipments: equipmentList } = useEquipmentStore();
    const [name, setNmae] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const equipment = Array.isArray(equipmentList) ? equipmentList.find((e) => e._id === id) : undefined;

    useEffect(() => {
        clearErrors();
    }, [id, clearErrors]);

    useEffect(() => {
        if (!equipment) return;
        setNmae(equipment.name);
        setDescription(equipment.description);
        setPrice(String(equipment.price));
    }, [equipment]);

    const handleUpdateEquipment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!equipment) return;

        const success = await editEquipment(equipment._id ,{
            name, description, price: Number(price)
        });

        if (success) {
            setNmae(equipment.name);
            setDescription(equipment.description);
            setPrice(String(equipment.price));
            clearErrors();
            navigate("/admin/carSettings/equipment/equipmentList");
            console.log("Equipment updated.");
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
          <div className="edit_equipment_form">
            <div className="update_equipment_header">
             <h2>Update Equipment</h2>
               <button className="back_equipment_btn" onClick={() => navigate("/admin/carSettings/equipment/equipmentList")}>
                <ArrowLeft size={18} />
               </button>
             </div>

             {error && <p className="equipment_form">{error}</p>}
             <form className="update_equipment_form" onSubmit={handleUpdateEquipment}>
               <label className="equipment_update_form_label">Equipment Nmae
                <input type="text" placeholder="Armrest" value={name}
                onChange={(e) => setNmae(e.target.value)}/>
               </label>
               <label className="equipment_update_form_label">Description: 
                <textarea rows={4} value={description} 
                onChange={(e) => setDescription(e.target.value)}/>
               </label>
              <label className="equipment_update_form_label">Price: 
                <input type="number" value={price} placeholder="350"
                 onChange={(e) => setPrice(e.target.value)}/>
             </label>
             <div className="button_update_equipment_form">
                    <button type="submit" className="update_equipment_btn">Update</button>
                </div>
             </form>
          </div>
          
        )}    
        </>
    )
}

export default EditEquipment;