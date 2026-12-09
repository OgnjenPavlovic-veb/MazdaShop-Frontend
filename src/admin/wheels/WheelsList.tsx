import "../../css.files/wheelsCss/wheelsList.css";
import { useWheelsStore } from "../../store/wheels.store";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface WheelsListProps {
    search: string;
}

const WheelsList = ({ search }: WheelsListProps) => {

    const { clearErrors, wheelsList, loading, deleteWheels, carWheels } = useWheelsStore();
    const navigate = useNavigate();

    useEffect(() => {
        const time = setTimeout(() => {
            wheelsList({ search });
        }, 400);
        clearErrors();
        return () => clearTimeout(time);
    }, [search]);

    const handleDeleteWheels = async (e: React.FormEvent, wheelsId: string) => {
        e.preventDefault();

        const success = await deleteWheels(wheelsId);
        if (success) {
            clearErrors();
            wheelsList({ search });
            console.log("Wheels deleted.");
        }
    }

    return (
        <>
        <div className="wheels_list_wrapper">
            {loading && carWheels.length === 0 ? (
         <div className="loading_div_carList">
           <div className="spiner_div"></div>
             <h1>Loading...</h1>
          </div>
        ) : ( 
           carWheels.map((wheel) => (
            <div className="wheels_box" key={wheel._id}>
                <p>Wheels Name: <span>{wheel.name}</span></p>
                <p>Size: <span>{wheel.size}</span></p>
                <p>Brand: <span>{wheel.brand}</span></p>
                <p>Price: <span>${wheel.price}</span></p>
                <div className="wheels_box_btns">
                    <button type="button" onClick={() => navigate(`/admin/carSettings/wheels/editWheels/${wheel._id}`)}>Edit</button>
                    <button type="button" onClick={(e) => handleDeleteWheels(e, wheel._id)}>Delete</button>
                </div>
            </div>
           ))
        )}   
        </div>
        </>
    )
}

export default WheelsList;