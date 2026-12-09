import "../../css.files/dealershipCss/dealershipList.css";
import { useEffect } from "react";
import { useShopStore } from "../../store/dealership.store";
import { useNavigate } from "react-router-dom";


interface DealershipProps {
   search: string;
}

const DealershipList = ({ search }: DealershipProps) => {

    const { loading, clearErrors, shopList, deleteShop, shops } = useShopStore();
    const navigate = useNavigate();
    
    useEffect(() => {
        const time = setTimeout(() => {
            shopList({ search });
        }, 400);
        clearErrors();
        return () => clearTimeout(time);
    }, [search]);

    const handleDeleteShop = async (e: React.FormEvent, shopId: string) => {
        e.preventDefault();

        const success = await deleteShop(shopId);
        if (success) {
            clearErrors();
            shopList({ search });
            console.log("Dealership deleted.");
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
           shops.map((item) => (
             <div className="dealership_box" key={item._id}>
                <div className="dealership_info">
                <p>Name: <span>{item.name}</span></p>
                <p>City: <span>{item.city}</span></p>
                <p>Address: <span>{item.address}</span></p>
                <p>Phone: <span>{item.phone}</span></p>
                <p>Email: <span>{item.email}</span></p>
                <p>Working Hours: <span>{item.workingHours}</span></p>
                </div>
                <div className="dealership_box_btns">
                    <button type="button" onClick={() => navigate(`/admin/dealershipSettings/editDealership/${item._id}`)}>Edit</button>
                    <button type="button" onClick={(e) => handleDeleteShop(e, item._id)}>Delete</button>
                </div>
             </div>
           ))
        )}    
        </>
    )
}

export default DealershipList;