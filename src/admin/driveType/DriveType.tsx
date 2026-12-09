import "../../css.files/driveTypeCss/driveType.css";
import { useDriveTypeStore } from "../../store/driveType.store";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const DriveType = () => {

    const { loading, error, clearErrors, createDriveType } = useDriveTypeStore();
    const navigate = useNavigate();

    const [name, setName] = useState("");

    useEffect(() => {
        clearErrors();
    }, []);

    const handleCreateDriveType = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await createDriveType({ name });
        if (success) {
            clearErrors();
            setName("");
            navigate("/admin/carSettings/driveType/driveTypeList");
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
            <div className="create_driveType_container">
                <div className="create_driveType_header">
                  <h2>Create Drive Type</h2>
                  <button className="back_driveType_btn" onClick={() => navigate("/admin/carSettings/driveType/driveTypeList")}>
                    <ArrowLeft size={18} />
                  </button>
                </div>
 
               {error && ( <p className="driveType_error_msg">{error}</p>)}
               <form className="create_driveType_form" onSubmit={handleCreateDriveType}>
                 <label className="create_driveType_form_label">Drive Type Name
                    <input type="text" value={name} placeholder="Front-Wheel Drive (FWD)"
                    onChange={(e) => setName(e.target.value)}/> 
                 </label>
                 <div className="button_create_driveType_form">
                    <button type="submit" className="create_driveType_btn">Create</button>
                </div>
                </form> 
            </div>
        )}    
        </>
    )
}

export default DriveType; 