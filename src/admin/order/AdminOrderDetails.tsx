import "../../css.files/orderCss/adminOrderDetails.css";
import { useOrderStore, type OrderStatus } from "../../store/order.store";
import { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useParams } from "react-router-dom";
import { X } from "lucide-react";
import Select from "react-select";

const allowedStatusTransitions: Record<OrderStatus, OrderStatus[]> = {
    Pending: ["Confirmed", "Rejected"],
    Confirmed: ["Processing"],
    Processing: ["ReadyForPickup"],
    ReadyForPickup: ["Completed"],
    Completed: [],
    Cancelled: [],
    Rejected: []
};


const AdminOrderDetails = () => {
    
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate();
    const { loading, error, updateOrderStatus, getAdminOrderDetails, clearErrors, order } = useOrderStore();

    const [statusForm, setStatusForm] = useState(false);
    const [status, setStatus] = useState<OrderStatus>();
    const [rejectionReason, setRejectionReason] = useState("");
    const [note, setNote] = useState("");
    
    useEffect(() => {
       clearErrors();
       if (id) {
        getAdminOrderDetails(id);
       } 
    }, [clearErrors, id, getAdminOrderDetails]);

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

    const statusOptions = order ? allowedStatusTransitions[order.status].map((status) => ({
        value: status,
        label: status === "ReadyForPickup" ? "Ready For Pickup" : status
    })) : [];

    const handleChangeOrderStatus = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!order?._id || !status) return;

        const success = await updateOrderStatus(order?._id, { status, rejectionReason, note })
        if (success) {
            clearErrors();
            setStatusForm(false);
            setRejectionReason("");
            setNote("");
            console.log("Status Changed.");
        }
    }

    return (
        <>
      {loading ? (
            <div className="loading_div">
                <div className="loading_spiner"></div>
                <h1>Loading...</h1>
            </div>
        ) : !order ? (
            <div className="admin_order_details_container">
                <h2>Order not found.</h2>
                {error && <p>{error}</p>}
            </div>
        ) : (
           <div className="admin_order_details_container">
              <div className="admin_order_details_page">
                <div className="admin_order_details_header_details">
                    <div className="admin_order_header_btns_details">
                        <button type="button" onClick={() => navigate("/admin/orderSettings")}>
                            <ArrowLeft size={18}/>
                        </button>
                        <button type="button" onClick={() => {setStatusForm(true);
                         setRejectionReason(""); setNote("");
                        }}>Change Order Status</button>
                    </div>
                    <h1>Order Details</h1>
                    <p>Order Number: {order?.orderNumber}</p>
                </div>

                <div className="admin_order_items_list_details">
                     {order?.items.map((item) => (
                        <div className="admin_order_items_box" key={item._id}>
                            <div className="admin_order_item_image_box">
                                <img src={item.image} alt={item.carModel}/>
                            </div>

                            <div className="admin_order_item_informations_details">
                                <p>Car Model: <span>{item.carModel}</span></p>
                                <p>Price: <span>{item.price}</span></p>
                                <p>Quantity: <span>{item.quantity}</span></p>
                            </div>
                        </div>
                     ))}
                </div>

                <div className="admin_order_customer_information_details">
                    <h3>Customer Informations</h3>
                    <p>Customer Name: <span>{order?.customer.firstName} {order?.customer.lastName}</span></p>
                    <p>Customer Email Address: <span>{order?.customer.email}</span></p>
                    <p>Customer Phone: <span>{order?.customer.phone}</span></p> 
                </div>

                <div className="admin_order_dealership_information_details">
                     <h3>Dealership Informations / Pickup Location</h3>
                     <p>Dealership: <span>{order?.dealershipSnapshot.name}</span></p>
                     <p>Dealership Location: <span>{order?.dealershipSnapshot.city}</span></p>
                     <p>Dealership Address: <span>{order?.dealershipSnapshot.address}</span></p>
                     <p>Dealership: Email Address: <span>{order?.dealershipSnapshot.email}</span></p>
                     <p>Dealership: Phone: <span>{order?.dealershipSnapshot.phone}</span></p> 
                </div>

                <div className="admin_order_information_details">
                      <h3>Order Informations</h3>
                      <p>Quantity of items: <span>{order?.items.length}</span></p>
                      <p>Total Price: <span>{order?.totalPrice}</span></p>
                      <p>Pickup Date: <span>{order?.totalPrice}</span></p>
                      <p>Created at: <span>{order?.createdAt ? new Date(order.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "N/A"}</span></p>
                      <p>Pickup Date: <span>{formatPickupDate(order?.pickupDate)}</span></p>
                      <p>Status: <span>{order.status}</span></p>
                      <div className="note_order_section">
                          <p>Customer Note: <span>{order?.customerNote}</span></p>
                      </div>

                      <div className="admin_order_note_section">
                          {order?.cancellationReason && (
                            <div className="order_cancellationReason_note">
                                <p>Cancellation Reason: <span>{order.cancellationReason}</span></p>
                            </div>
                          )}

                          {order?.rejectionReason && (
                            <div className="order_rejectionReason_note">
                                <p>Rejection Reason: <span>{order.rejectionReason}</span></p>
                            </div>
                          )}
                      </div>
                </div>

               {statusForm && (
                    <div className="update_status_containe_detailsr">
                        <div className="header_status_form">
                        <h3>Change Order Status</h3>
                        <button onClick={() => setStatusForm(false)} className="x_status_btn">
                                <X size={18}/>
                            </button>
                        </div>
                        <p className="current_status">Current Status: <span>{order.status}</span></p>
                        {error && ( <p className="admin_order_update_status_error_msg">{error}</p> )}
                        <form onSubmit={handleChangeOrderStatus} className="update_status_form">
                            <div className="admin_order_select_status">
                                <label>Status</label>
                                <Select options={statusOptions} classNamePrefix="admin-select"
                                 onChange={(status) => setStatus(status ? status.value : order?.status)}
                                 isClearable placeholder="Search..."/>
                            </div>
                            <label>Rejection Reason
                                <textarea placeholder="Rejection Reason" value={rejectionReason} 
                                onChange={(e) => setRejectionReason(e.target.value)}/>
                            </label>

                            <label>Admin Note
                                <textarea placeholder="Admin Note" value={note}
                                onChange={(e) => setNote(e.target.value)}/>
                            </label>

                            <div className="admin_order_update_status_form_btn">
                                <button type="submit">Change Status</button>
                            </div>
                        </form>
                    </div>
               )} 

              </div>
           </div>
        )}    
        </>
    )
}

export default AdminOrderDetails;