import "../css.files/orderCss/order.css";
import { useOrderStore } from "../store/order.store";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

const formatPickupDate = (dateValue?: string) => {
    if (!dateValue) return "Not specified";

    const parsedDate = new Date(dateValue);
    if (Number.isNaN(parsedDate.getTime())) {
        return dateValue.slice(0, 10);
    }

    return parsedDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};

const Order = () => {

    const navigate = useNavigate();
    const { loading, order } = useOrderStore();

    return (
        <>
        {loading ? (
            <div className="loading_div">
                <div className="loading_spiner"></div>
                <h1>Loading...</h1>
            </div>
        ) : (
          <div className="order_success_container">
             <div className="order_success_page">
                <div className="icon">
                    <CheckCircle2 size={38} strokeWidth={2.2} />
                </div>
                <h1>Order successfully created!</h1>
                <p>Your order request has been successfully submitted.</p>
                <p><span>Pending confirmation</span></p>

                <div className="order_information">
                    <p>Order number: <span>{order?.orderNumber}</span></p>
                    <p>Status: <span>{order?.status}</span></p>
                    <p>Requested pickup date: <span>{formatPickupDate(order?.pickupDate)}</span></p>
                </div>

                <div className="customer_information">
                    <p>{order?.customer.firstName} {order?.customer.lastName}</p>
                    <p>{order?.customer.email}</p>
                    <p>{order?.customer.phone}</p>
                </div>
                <div className="pickup_location">
                    <h3>Pickup location</h3>
                    <p>{order?.dealershipSnapshot.name}</p>
                    <p>{order?.dealershipSnapshot.address} - {order?.dealershipSnapshot.city}</p>
                </div>
                <div className="order_botton_section">
                    <p><span>
                        The dealership will review your request and confirm the pickup date.
                         You will receive an update when the order status changes.
                    </span></p>
                   <button type="button" onClick={() => navigate("/")}>Continue shopping</button>
                </div>
             </div>
          </div> 
        )}    
        </>
    )
}

export default Order;