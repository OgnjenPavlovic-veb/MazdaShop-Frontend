import "../../css.files/dealershipCss/editDealership.css";
import { useShopStore } from "../../store/dealership.store";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useParams } from "react-router-dom";


const EditDealership = () => {

    const { id } = useParams();
    const { loading, error, clearErrors, updateShop, shops: shopList } = useShopStore();
    const navigate = useNavigate();
    
    const shop = Array.isArray(shopList) ? shopList.find((item) => item._id === id) : undefined;

    const [name, setName] = useState("");
    const [city, setCity] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [workingHours, setWorkingHours] = useState("");

    useEffect(() => {
        clearErrors();
    }, [id]);

    useEffect(() => {
        if (!shop) return;
        setName(shop?.name);
        setCity(shop?.city);
        setAddress(shop?.address);
        setPhone(shop?.phone);
        setEmail(shop?.email);
        setWorkingHours(shop?.workingHours);
    }, [shop]);

    const handleUpdateShop = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!shop) return;

        const updateData: {
          name?: string;
          city?: string;
          address?: string;
          phone?: string;
          email?: string;
          workingHours?: string;
        } = {};

        if (name !== shop.name) updateData.name = name;
        if (city !== shop.city) updateData.city = city;
        if (address !== shop.address) updateData.address = address;
        if (phone !== shop.phone) updateData.phone = phone;
        if (email !== shop.email) updateData.email = email;
        if (workingHours !== shop.workingHours) {
            updateData.workingHours = workingHours;
        }

        if (Object.keys(updateData).length === 0) {
            console.log("No changes detected.");
            return;
        }

        const success = await updateShop(shop._id, updateData);
        if (success) {
            setName(name);
            setCity(city);
            setAddress(address);
            setPhone(phone);
            setEmail(email);
            setWorkingHours(workingHours);
            clearErrors();
            console.log("Dealership updated.");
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
          <div className="update_dealership_container">
            <div className="update_dealership_header">
                <h2>Update Dealership</h2>
                <button className="update_dealership_back_btn" onClick={() => navigate("/admin/dealershipSettings/dealershipList")}>
                    <ArrowLeft size={18}/>
                </button>
            </div>
            {error && (<p className="update_dealership_error_msg">{error}</p>)}
            <form className="update_dealership_form" onSubmit={handleUpdateShop}>
                <label className="update_dealership_form_label">Dealership name
                    <input type="text" placeholder="Central Shop Belgrade" value={name}
                    onChange={(e) => setName(e.target.value)}/>
                 </label>
             
                <label className="update_dealership_form_label">City
                    <input type="text" placeholder="Belgrade" value={city}
                    onChange={(e) => setCity(e.target.value)}/>
                </label>

                <label className="update_dealership_form_label">Address
                    <input type="text" placeholder="Studentska 2" value={address}
                    onChange={(e) => setAddress(e.target.value)}/>
                </label>

                <label className="update_dealership_form_label">Phone Number
                    <input type="text" placeholder="+381 60 123 ***" value={phone}
                    onChange={(e) => setPhone(e.target.value)}/>
                </label>

                <label className="update_dealership_form_label">Email
                    <input type="text" placeholder="mazdaBelgrade@gmail.com" value={email}
                    onChange={(e) => setEmail(e.target.value)}/>
                </label>

                <label className="update_dealership_form_label">Working Hours
                    <input type="text" placeholder="8AM - 8PM" value={workingHours}
                    onChange={(e) => setWorkingHours(e.target.value)}/>
                </label>
                <div className="update_dealership_form_btn">
                    <button type="submit" className="update_dealership_btn">Update</button>
                </div>
            </form>
          </div>
        )}   
        </>
    )
}

export default EditDealership;