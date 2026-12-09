import "../css.files/orderCss/myOrdersDetails.css";
import { useOrderStore } from "../store/order.store";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useParams } from "react-router-dom";

const MyOrdersDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { loading, order, clearErrors, cancelMyOrder, getOrderDetails } = useOrderStore();
    const [warning, setWarning] = useState(false);
    const [form, setForm] = useState(false);
    const [cancellationReason, setCancellationReason] = useState("");
 
    useEffect(() => {
        clearErrors();
        if (id) {
         getOrderDetails(id);
        }
    }, [id ,clearErrors, getOrderDetails]);

    const handleCancelMyOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order?._id) return;

    const success = await cancelMyOrder(order._id, { cancellationReason });
        if (success) {
            clearErrors();
            setWarning(false);
            setForm(false);
            setCancellationReason("");
            navigate("/orderList");
            console.log("Order canceled successfully.");
        }
    };


    return (
        <>
        {loading ? (
            <div className="loading_div">
                <div className="loading_spiner"></div>
                <h1>Loading...</h1>
            </div>
        ) : (
          <div className="my_order_details_container">
            <div className="my_order_details_page">
                <h1>Order Number <span>{order?.orderNumber}</span></h1>

                <div className="my_order_control">
                    <button className="my_order_back_btn" onClick={() => navigate("/orderList")}>
                       <ArrowLeft size={18}/>
                    </button>
                    {order?.status === "Pending" && (
                      <button type="button" onClick={() => setWarning(true)}>Cancel Order</button>
                    )}
                </div>

                <div className="my_order_items_list">
                    {order?.items.map((item) => (
                        <div className="one_item_box" key={item._id}>
                            <div className="my_order_details_image">
                                <img src={item.image} alt={item.carModel}/>
                            </div>

                            <div className="my_order_item_information">
                                <p>Car Model: <span>{item.carModel}</span></p>
                                <p>Price: <span>{item.price}</span></p>
                                <p>Quantity: <span>{item.quantity}</span></p>
                            </div>
                            
                        </div>
                    ))}
                </div>

                <div className="my_order_customer_information">
                    <p>Full Name: <span>{order?.customer.firstName} {order?.customer.lastName}</span></p>
                    <p>Email Address: <span>{order?.customer.email}</span></p>
                    <p>Phone: <span>{order?.customer.phone}</span></p>
                </div>
                <div className="my_order_pickup_location">
                    <p>Izabran Dealership Information: 
                        <span>Dealership Name: {order?.dealershipSnapshot.name}</span>
                        <span>City: {order?.dealershipSnapshot.city}</span>
                        <span>Address: {order?.dealershipSnapshot.address}</span>
                        <span>Dealership Email Address: {order?.dealershipSnapshot.email}</span>
                        <span>Dealership Phone Number {order?.dealershipSnapshot.phone}</span>
                    </p>
                </div>
                <div className="my_order_totalprice_status">
                    <p>Total Price: <span>{order?.totalPrice}</span></p>
                    <p>Status: <span>{order?.status}</span></p>
                </div>
                <div className="my_order_admin_messages">
                    <h2>Messages from MazdaShop</h2>

                    {order?.statusHistory.some((history) => history.note) ? (
                        order.statusHistory
                            .filter((history) => history.note)
                            .map((history, index) => (
                                <div className="admin_message_box" key={index}>
                                    <div className="admin_message_header">
                                        <strong>MazdaShop</strong>
                                        <span>{history.status}</span>
                                    </div>

                                    <p>{history.note}</p>

                                    <small>
                                        {new Date(history.changedAt).toLocaleString("sr-RS", {
                                            day: "2-digit",
                                            month: "2-digit",
                                            year: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit"
                                        })}
                                    </small>
                                </div>
                            ))
                    ) : (
                        <p>There are no messages from MazdaShop yet.</p>
                    )}
                </div>
            </div>

            {form && (
                <div className="cancel_order_container">
                    <button type="button" onClick={() => {setForm(false); setWarning(true)}}>
                        <ArrowLeft size={18}/>
                    </button>
                    <form onSubmit={handleCancelMyOrder} className="cancel_order_form">
                        <label>Note
                            <textarea value={cancellationReason} placeholder="I want to cancel my order."
                            onChange={(e) => setCancellationReason(e.target.value)}/>
                        </label>
                        <button type="submit" disabled={loading}>
                            {loading ? "Cancelling..." : "Cancel Order"}
                        </button>
                    </form>
                </div>
            )}


            {warning && (
                <div className="warning_container">
                    <h4>Are you sure you want to cancel your order?</h4>
                    <p>After you cancel the order, it will be permanently deleted and you will not be able to get it back.</p>
                    <div className="warning_btns">
                        <button type="button" onClick={() => setWarning(false)}>Close</button>
                        <button type="button" onClick={() => {setForm(true); setWarning(false)}}>Cancel Order</button>
                    </div>
                </div>
            )}
          </div>
        )}    
        </>
    )
}

export default MyOrdersDetails;