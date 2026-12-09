import "../../css.files/colorCss/colorList.css";
import { useColorSore } from "../../store/color.store";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface ColorListProps {
    search: string;
}

const ColorList = ({ search }: ColorListProps) => {
   
    const { colorList, loading, colors, clearErrors, deleteColor } = useColorSore();
    const navigate = useNavigate();
          
        useEffect(() => {
            const time = setTimeout(() => {
              colorList({ search });
            }, 400);
            clearErrors();
            return () => clearTimeout(time);
        }, [search]);
     
    const handleDeleteColor = async (e: React.FormEvent, colorId: string) => {
        e.preventDefault();
        
        const success = await deleteColor(colorId);
        if (success) {
            clearErrors();
            colorList({
                    search
                 });
            console.log("Color deleted.");
        }
    }    

    return (
        <>
        <div className="color_list_wrapper">
        {loading && colors.length === 0 ? (
         <div className="loading_div_carList">
           <div className="spiner_div"></div>
             <h1>Loading...</h1>
          </div>
        ) : ( 
            colors.map((color) => (
                <div className="color_box" key={color._id}>
                    <p>{color.name} - <span>$</span>{color.price}</p>
                    <div className="color_box_btns">
                        <button className="edit_btn" onClick={() => navigate(`/admin/carSettings/colors/editColor/${color._id}`)}>Edit</button>
                        <button className="delete_btn" onClick={(e) => handleDeleteColor(e, color._id)}>Delete</button>
                    </div>
                </div>
            ))
        )}
        </div>
        </>
    )
}

export default ColorList;