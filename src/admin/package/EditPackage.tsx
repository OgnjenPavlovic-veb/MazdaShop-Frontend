import "../../css.files/packageCss/editPackage.css";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Select from "react-select";
import { usePackageStore } from "../../store/package.store";
import { useEquipmentStore } from "../../store/equipment.store";
import { useNavigate } from "react-router-dom";


const EditPackage = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const { equipments, equipmentList } = useEquipmentStore();
    const { loading, error, clearErrors, editPackage, packages: packageList } = usePackageStore();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [equipment, setEquipment] = useState<string[]>([]);

    const pack = Array.isArray(packageList) ? packageList.find((p) => p._id === id) : undefined;

    useEffect(() => {
        clearErrors();
        equipmentList({ search: "" });
    }, [id, clearErrors]);

    useEffect(() => {
        if (!pack) return;

        setName(pack.name);
        setDescription(pack.description);
        setPrice(String(pack.price));
        setEquipment(pack.equipment.map((item) => typeof item === "string" ? item : item._id ));
    }, [pack]);

    const equipmentOptions = equipments.map((item) => ({
        value: item._id,
        label: `${item.name} - ${item.price}`
    }));

    const handleUpdatePackage = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!pack) return;

        const success = await editPackage(pack._id, {
            name, description, price: Number(price), equipment
        });

        if (success) {
            clearErrors();
            equipmentList({ search: "" }); 
            console.log("Package updeted.");
            navigate("/admin/carSettings/package/packageList");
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
           <div className="edit_package_form">s
            <div className="update_package_header">
             <h2>Update Package</h2>
             <button className="back_package_btn" onClick={() => navigate("/admin/carSettings/package/packageList")}>
               <ArrowLeft size={18} />
             </button>
            </div>

            {error && <p className="package_form">{error}</p>}
            <form className="update_package_from" onSubmit={handleUpdatePackage}>
               <label className="update_package_label">Package Name
                    <input type="text" placeholder="Base package" value={name}
                    onChange={(e) => setName(e.target.value)}/>
                </label>
                <label className="update_package_label">Price
                    <input type="number" placeholder="980" value={price}
                    onChange={(e) => setPrice(e.target.value)}/>
                </label>
                <div className="equipment_options_div_select">
                    <label>Equipment</label>
                    <Select options={equipmentOptions} isClearable isMulti
                    value={equipmentOptions.filter((option) => equipment.includes(option.value))}
                    onChange={(eq) => setEquipment(eq ? eq.map((e) => e.value) : [])}
                    className="package_update_select" placeholder="Select..."/>
                </div>
                <div className="package_update_description">
                    <label>Description
                        <textarea rows={4} placeholder="Package description" value={description}
                        onChange={(e) => setDescription(e.target.value)}/>
                    </label>
                </div>
                <div className="button_update_package_form">
                  <button type="submit" className="update_package_btn">Update</button>
                </div> 
            </form>
           </div>
        )}  
        </>
    )
}

export default EditPackage;