import "../../css.files/packageCss/package.css";
import React, { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Select from "react-select";
import { usePackageStore } from "../../store/package.store";
import { useEquipmentStore } from "../../store/equipment.store";
import { useNavigate } from "react-router-dom";


const Package = () => {

    const navigate = useNavigate();
    const { loading, error, clearErrors, createPackage } = usePackageStore();
    const { equipments, equipmentList } = useEquipmentStore();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [equipment, setEquipment] = useState<string[]>([]);

    useEffect(() => {
        clearErrors();
        equipmentList({ search: "" });
    }, []);

    const equipmentOptions = equipments.map((item) => ({
        value: item._id,
        label: `${item.name} - ${item.price}`
    }));


    const handleCreatePackage = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await createPackage({
            name, description, price: Number(price), equipment
        });

        if (success) {
            setName("");
            setDescription("");
            setPrice("");
            setEquipment([]);
            clearErrors();
            equipmentList({ search: "" });
            navigate("/admin/carSettings/package/packageList");
            console.log("Package created.");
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
        <div className="create_package_container">
           <div className="create_package_header">
            <h2>Create Package</h2>
             <button className="back_package_btn" onClick={() => navigate("/admin/carSettings/package/packageList")}>
               <ArrowLeft size={18} />
             </button>
            </div>
             {error && <p className="package_form">{error}</p>}
             <form className="create_package_form" onSubmit={handleCreatePackage}>
                <label className="create_package_label_form">Package Name
                    <input type="text" placeholder="Base package" value={name}
                    onChange={(e) => setName(e.target.value)}/>
                </label>
                <label className="create_package_label_form">Price
                    <input type="number" placeholder="980" value={price}
                    onChange={(e) => setPrice(e.target.value)}/>
                </label>
                <div className="equipment_options_div_select">
                    <label>Equipment</label>
                    <Select options={equipmentOptions} isClearable isMulti
                    onChange={(eq) => setEquipment(eq ? eq.map((e) => e.value) : [])}
                    className="package_create_select" placeholder="Select..."/>
                </div>
                <div className="package_create_description">
                    <label>Description
                        <textarea rows={4} placeholder="Package description" value={description}
                        onChange={(e) => setDescription(e.target.value)}/>
                    </label>
                </div>
                <div className="button_create_package_form">
                    <button type="submit" className="create_package_btn">Create</button>
                </div>
             </form>
        </div>
        )}    
        </>
    )
}

export default Package;