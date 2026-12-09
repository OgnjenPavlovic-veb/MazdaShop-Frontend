import "../../css.files/driveTypeCss/editDriveType.css";
import { useDriveTypeStore } from "../../store/driveType.store";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useParams } from "react-router-dom";

const EditDriveType = () => {
      const { id } = useParams();
      const { clearErrors, error, loading, driveType: driveTypeList, updateDriveType } = useDriveTypeStore();
      const navigate = useNavigate();

      const drive = Array.isArray(driveTypeList) ? driveTypeList.find((d) => d._id === id) : undefined;

      const [name, setName] = useState("");
      
       useEffect(() => {
         clearErrors();
       }, [id, clearErrors]);

      useEffect(() => {
        if (!drive) return;
        clearErrors();
        setName(drive.name);
      }, [drive]);

      const handleUpdateDriveType = async (e: React.FormEvent) => {
         e.preventDefault();
         if (!drive) return;

         const success = await updateDriveType(drive._id, { name });
         if (success) {
            clearErrors();
            setName(drive.name);
            navigate("/admin/carSettings/driveType/driveTypeList");
            console.log("Drive Type updeted.");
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
             <div className="edit_driveType_container">
                <div className="update_driveType_header">
                  <h2>Update Drive Type</h2>
                  <button className="back_driveType_btn" onClick={() => navigate("/admin/carSettings/driveType/driveTypeList")}>
                    <ArrowLeft size={18} />
                  </button>
                </div>
                 {error && ( <p className="update_driveType_form_error_msg">{error}</p> )}
                 <form className="update_driveType_form" onSubmit={handleUpdateDriveType}>
                    <label className="update_driveType_form_label">Drive Type Name
                        <input type="text" value={name} placeholder="Front-Wheel Drive (FWD)" 
                        onChange={(e) => setName(e.target.value)}/>
                    </label>
                    <div className="button_update_driveType_form">
                        <button type="submit" className="update_driveType_btn">Update</button>
                     </div>
                 </form>
             </div>
        )}    
        </>
    )
}

export default EditDriveType;