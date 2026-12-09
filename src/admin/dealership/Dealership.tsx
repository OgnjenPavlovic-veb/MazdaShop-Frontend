import "../../css.files/dealershipCss/dealership.css";
import { useShopStore } from "../../store/dealership.store";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Dealership = () => {

    const { loading, error, clearErrors, createShop } = useShopStore();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [city, setCity] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [workingHours, setWorkingHours] = useState("");

    useEffect(() => {
        clearErrors();
    }, []);

    const handleCreateShop = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await createShop({
            name, city, address, email, phone, workingHours
        });

        if (success) {
            clearErrors();
            setName("");
            setCity("");
            setAddress("");
            setPhone("");
            setEmail("");
            setWorkingHours("");
            console.log("Dealership created.");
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
           <div className="create_dealership_container">
            <div className="create_color_header">
            <h2>Create new dealership</h2>
            <button className="dealership_back_btn_create_form" onClick={() => navigate("/admin/dealershipSettings/dealershipList")}>
               <ArrowLeft size={18}/>
            </button>
            </div>

             {error && (<p className="create_dealership_error_msg">{error}</p>)}
             <form className="create_dealership_from" onSubmit={handleCreateShop}>
                <label className="create_dealership_from_label">Dealership name
                    <input type="text" placeholder="Central Shop Belgrade" value={name}
                    onChange={(e) => setName(e.target.value)}/>
                </label>

                <label className="create_dealership_from_label">City
                    <input type="text" placeholder="Belgrade" value={city}
                    onChange={(e) => setCity(e.target.value)}/>
                </label>

                <label className="create_dealership_from_label">Dealership address
                    <input type="text" placeholder="Studentska 2" value={address}
                    onChange={(e) => setAddress(e.target.value)}/>
                </label>

                <label className="create_dealership_from_label">Phone Number
                    <input type="text" placeholder="+381 60 324***" value={phone}
                    onChange={(e) => setPhone(e.target.value)}/>
                </label>

                <label className="create_dealership_from_label">Email
                    <input type="text" placeholder="mazdaBelgdare@gmail.com" value={email}
                    onChange={(e) => setEmail(e.target.value)}/>
                </label>

                <label className="create_dealership_from_label">Working Hours
                    <input type="text" placeholder="8AM - 8PM" value={workingHours}
                    onChange={(e) => setWorkingHours(e.target.value)}/>
                </label>

                <div className="create_dealership_from_btn">
                    <button type="submit" className="create_dealership_btn">Create</button>
                </div>
             </form>

           </div>
        )}   
        </>
    )
}

export default Dealership;