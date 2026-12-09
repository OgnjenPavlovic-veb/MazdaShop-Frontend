import "../../css.files/driveTypeCss/driveTypeList.css";
import { useDriveTypeStore } from "../../store/driveType.store";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface DriveTypeListProps {
    search: string;
}


const DriveTypeList = ({ search }: DriveTypeListProps) => {

    const { loading, clearErrors, driveTypeList, driveType, deleteDriveType } = useDriveTypeStore();
    const navigate = useNavigate();

    useEffect(() => {
        const time = setTimeout(() => {
            driveTypeList({ search });
        }, 400);
        clearErrors();
        return () => clearTimeout(time);
    }, [search]);

    const handleDeleteDriveType = async (e: React.FormEvent, driveTypeId: string) => {
        e.preventDefault();

        const success = await deleteDriveType(driveTypeId);
        if (success) {
            clearErrors();
            driveTypeList({ search });
            console.log("Drive Type deleted.");
        }
    }

    return (
        <>
        <div className="driveType_list_wrapper">
          {loading && driveType?.length === 0 ? (
         <div className="loading_div_carList">
           <div className="spiner_div"></div>
             <h1>Loading...</h1>
          </div>
        ) : (
          driveType.map((item) => (
            <div className="driveType_box" key={item._id}>
                <p>Drive Type: <span>{item.name}</span></p>
                <div className="driveType_box_btns">
                    <button type="button" onClick={() => navigate(`/admin/carSettings/driveType/editDriveType/${item._id}`)}>Edit</button>
                    <button type="button" onClick={(e) => handleDeleteDriveType(e, item._id)}>Delete</button>
                </div>
            </div>
          ))   
        )}    
        </div>
        </>
    )
}

export default DriveTypeList;