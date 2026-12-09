import "../../css.files/fuelCss/editFuel.css";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useFuelStore } from "../../store/fuel.store";
import { useParams } from "react-router-dom";

const EditFuel = () => {

     const { id } = useParams();
     const { loading, error, clearErrors, updateFuel, fuel: fuelList } = useFuelStore();
     const navigate = useNavigate();
 
     const [name, setName] = useState("");
     const fu = Array.isArray(fuelList) ? fuelList.find((f) => f._id === id) : undefined;

     useEffect(() => {
        if (!fu) return;
        clearErrors();
        setName(fu.name);
     }, [fu]);

     const handleUpdateFuel = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!fu) return;

        const success = await updateFuel(fu._id, { name });
        if (success) {
            clearErrors();
            setName(fu.name);
            console.log("Fuel updated.");
            navigate("/admin/carSettings/fuel/fuelList");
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
             <div className="edit_fuel_container">
                <div className="update_fuel_header">
                 <h2>Update Fuel</h2>
                 <button className="back_fuel_btn" onClick={() => navigate("/admin/carSettings/fuel/fuelList")}>
                  <ArrowLeft size={18} />
                 </button>
              </div>

              {error && ( <p className="update_fuel_form_error_msg">{error}</p> )}
              <form className="update_fuel_form" onSubmit={handleUpdateFuel}>
                <label className="update_fuel_form_label">Fuel Name
                    <input type="text" value={name} placeholder="Petrol"
                    onChange={(e) => setName(e.target.value)}/>
                </label>
                <div className="button_update_fuel_form">
                    <button type="submit" className="update_fuel_btn">Update</button>
                </div>
              </form>
             </div>
        )}    
        </>
    )
}

export default EditFuel;