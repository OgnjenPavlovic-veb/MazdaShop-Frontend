import "../../css.files/equipmentCss/equipmentList.css";
import { useEquipmentStore } from "../../store/equipment.store";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface EquipmentListProps {
    search: string
}

const EquipmentList = ({ search }: EquipmentListProps) => {
  
    const { loading, equipmentList, deleteEquipment, clearErrors, equipments } = useEquipmentStore();
    const navigate = useNavigate();

    useEffect(() => {
        const time = setTimeout(() => {
            equipmentList({ search });
        }, 400);
        clearErrors();
        return () => clearTimeout(time);
    }, [search]);

    const handleDeleteEquipment = async (e: React.FormEvent, equipmentId: string) => {
        e.preventDefault();

        const success = await deleteEquipment(equipmentId);
        if (success) {
            clearErrors();
            equipmentList({ search });
            console.log("Equipment deleted.");
        }
    }
    return (
        <>
        <div className="equipment_list_wrapper">
            {loading && equipments.length === 0 ? (
         <div className="loading_div_carList">
           <div className="spiner_div"></div>
             <h1>Loading...</h1>
          </div>
        ) : ( 
           equipments.map((equipment) => (
             <div className="equipment_box" key={equipment._id}>
                <div className="equipment_info">
                <p>Name: <span>{equipment.name}</span></p>
                <p>Price: <span>{equipment.price}</span></p>
                <div className="description_div">
                    <p><span>{equipment.description}</span></p>
                </div>
                </div>

                <div className="equipment_box_btns">
                    <button type="button" onClick={() => navigate(`/admin/carSettings/equipment/editEquipment/${equipment._id}`)}>Edit</button>
                    <button type="button" onClick={(e) => handleDeleteEquipment(e, equipment._id)}>Delete</button>
                </div>
             </div>
           ))   
        )}    
        </div>
        
        </>
    )
}

export default EquipmentList;