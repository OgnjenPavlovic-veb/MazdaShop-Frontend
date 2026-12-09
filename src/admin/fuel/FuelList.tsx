import "../../css.files/fuelCss/fuelList.css";
import React, { useEffect } from "react";
import { useFuelStore } from "../../store/fuel.store";
import { useNavigate } from "react-router-dom";

interface FuelListProps {
    search: string;
}

const FuelList = ({ search }: FuelListProps) => {
 
    const { loading, clearErrors, deleteFuel, fuel, fuelList } = useFuelStore();
    const navigate = useNavigate();

    useEffect(() => {
        const time = setTimeout(() => {
            fuelList({ search })
        }, 400);
        clearErrors();
        return () => clearTimeout(time);
    }, [search]);

    const handleDeleteFuel = async (e: React.FormEvent, fuelId: string) => {
        e.preventDefault();

        const success = await deleteFuel(fuelId);
        if (success) {
            clearErrors();
            fuelList({ search });
            console.log("Fuel deleted.");
        }
    }

    return (
        <>
        <div className="fuel_list_wrapper">
            {loading && fuel.length === 0 ? (
         <div className="loading_div_carList">
           <div className="spiner_div"></div>
             <h1>Loading...</h1>
          </div>
        ) : ( 
            fuel.map((item) => (
                <div className="fuel_box" key={item._id}>
                    <p>Name: <span>{item.name}</span></p>
                    <div className="fuel_box_btns">
                        <button type="button" onClick={() => navigate(`/admin/carSettings/fuel/editFuel/${item._id}`)}>Edit</button>
                        <button type="button" onClick={(e) => handleDeleteFuel(e, item._id)}>Delete</button>
                    </div>
                </div>
            ))
        )}    
        </div>
        </>
    )
}

export default FuelList;