import "../css.files/profileCss/ordersList.css";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useOrderStore } from "../store/order.store";
import { useEffect } from "react";


const OrdersList = () => {
   
    const navigate = useNavigate();
    const { loading, getMyOrders, clearErrors, orders, getOrderDetails } = useOrderStore();
    
    useEffect(() => {
       clearErrors();
       getMyOrders({ search: "" });
    }, []);

    const formatPickupDate = (dateValue?: string) => {
        if (!dateValue) return "N/A";
        const parsed = new Date(dateValue);
        if (Number.isNaN(parsed.getTime())) return dateValue.slice(0, 10);
        return parsed.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    return (
        <>
         {loading ? (
            <div className="loading_div">
                <div className="loading_spiner"></div>
                <h1>Loading...</h1>
            </div>
        ) : (
           <div className="my_orders_container">
            <div className="my_orders_header">
                <button onClick={() => navigate("/profile")}>
                    <ArrowLeft size={18} />
                </button>
                <h2>My Orders</h2>
            </div>
            <div className="my_orders_list">
               {orders.length === 0 ? (
                  <p>You haven't created any orders yet.</p>
               ) : (
                  orders.map((item) => (
                    <div className="my_order_box" key={item._id} onClick={() => {navigate(`/myOrderDetails/${item._id}`); getOrderDetails(item._id)}}>
                        <div className="my_order_image">
                            <img src={item.items[0]?.image} alt={item.items[0].carModel}/>
                        </div>
                        <h3>Order Number: {item.orderNumber}</h3>
                        <div className="my_order_information">
                            <p>Status: <span>{item.status}</span></p>
                            <p>Total: <span>€{item.totalPrice.toFixed(2)}</span></p>
                            <p>Pickup date: <span>{formatPickupDate(item.pickupDate)}</span></p>
                            <p>Dealership: <span>{item.dealershipSnapshot.name}</span></p>
                        </div>
                    </div>
                  ))
               )}
            </div>
           </div>
        )}    
        </>
    )
}

export default OrdersList;