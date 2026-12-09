import "../../css.files/fuelCss/fuel.css";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useFuelStore } from "../../store/fuel.store";

const Fuel = () => {

      const { loading, error, clearErrors, createFuel } = useFuelStore();
      const navigate = useNavigate();

      const [name, setName] = useState("");

      useEffect(() => {
        clearErrors();
      },[]);

      const handleCreateFuel = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await createFuel({ name });
        if (success) {
            clearErrors();
            setName("");
            console.log("Fuel created.");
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
         <div className="create_fuel_container">
            <div className="create_fuel_header">
              <h2>Fuel Color</h2>
               <button className="back_fuel_btn" onClick={() => navigate("/admin/carSettings/fuel/fuelList")}>
                    <ArrowLeft size={18} />
                </button>
            </div>

            {error && (<p className="create_fuel_error_msg">{error}</p>)}
            <form className="create_fuel_form" onSubmit={handleCreateFuel}>
                <label className="create_fuel_form_label">Fuel Name
                    <input type="text" value={name} placeholder="Petrol" 
                    onChange={(e) => setName(e.target.value)}/> 
                </label>
                <div className="button_create_fuel_form">
                    <button type="submit" className="create_fuel_btn">Create</button>
                </div>
            </form>
         </div>
        )}    
        </>
    )
}

export default Fuel;