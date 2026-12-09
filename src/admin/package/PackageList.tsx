import "../../css.files/packageCss/packageList.css";
import { useEffect } from "react";
import { usePackageStore } from "../../store/package.store";
import { useNavigate } from "react-router-dom";

interface PackageListProps {
    search: string;
}

const PackageList = ({ search }: PackageListProps) => {
 
    const navigate = useNavigate();
    const { loading, clearErrors, packageList, deletePackage, packages } = usePackageStore();
    
    useEffect(() => {
        const time = setTimeout(() => {
            packageList({ search });
        }, 400);
        clearErrors();
        return () => clearTimeout(time);
    }, [search]);

    const handleDeletePackage = async (e: React.FormEvent, packageId: string) => {
        e.preventDefault();

        const success = await deletePackage(packageId);
        if (success) {
            clearErrors();
            packageList({ search });
            console.log(" Package deleted.");
        }
    }

    return (
        <>
        <div className="package_list_wrapper">
        {loading && packages.length === 0 ? (
         <div className="loading_div_carList">
           <div className="spiner_div"></div>
             <h1>Loading...</h1>
          </div>
        ) : (
           packages.map((pack) => (
            <div className="package_box" key={pack._id}>
                <div className="package_info">
                <p>Nmae: <span>{pack.name}</span></p>
                <p>Price: <span>{pack.price}</span></p>
                <p>Equipment: 
                    <span>
        {pack.equipment.length > 0 ? pack.equipment.map((item) => typeof item ==="string" ? item : item.name).join(", ") : "No equipment"}
                    </span></p>
                </div>

                <div className="description_div_package_settings">
                    <p>Description: <span>{pack.description}</span></p>
                </div>
 
                <div className="package_box_btns">
                    <button type="button" onClick={() => navigate(`/admin/carSettings/package/editPackage/${pack._id}`)}>Edit</button>
                    <button type="button" onClick={(e) => handleDeletePackage(e, pack._id)}>Delete</button>
                </div>
        
            </div>
           ))
        )}   
        </div>
        </>
    )
}

export default PackageList;