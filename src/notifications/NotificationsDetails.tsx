import "../css.files/notificationsCss/notificationsDetails.css";
import { useNavigate } from "react-router-dom";
import { useNotificationStore } from "../store/notification.store";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useParams } from "react-router-dom";

const NotificationsDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const { loading, clearErrors, getMyNotifications, notifications } = useNotificationStore();

    const notification = Array.isArray(notifications) ? notifications.find((item) => item._id === id) : undefined;

    useEffect(() => {
        clearErrors();
        getMyNotifications();
    }, []);

    return (
        <>
        {loading ? (
            <div className="loading_div">
                <div className="loading_spiner"></div>
                <h1>Loading...</h1>
            </div>
        ) : (
          <div className="notifications_details_container">
            <div className="notifications_details_page" >
              
                <div className="notifications_details_header">
                    <button type="button" onClick={() => navigate("/notifications")}>
                        <ArrowLeft size={18} />
                    </button>
                    {notification?.isRead && ( <p>Read</p>)}
                </div>

                <div className="mazda_notification">
                    <h1>MazdaShop</h1>
                    <p>Official notification</p>
                    <div className="mazda_notification_contant">
                        <strong>Contant</strong>
                        <p>Email: <span>{notification?.order.dealershipSnapshot.email}</span></p>
                        <p>Phone: <span>{notification?.order.dealershipSnapshot.phone}</span></p>
                    </div>
                </div>

                <div className="notification_message">
                    <p>{notification?.title}</p>
                    <p><span>{notification?.message}</span></p>
                </div>

                <div className="notification_message_order_details">
                    <strong>Order information</strong>
                    <p>Order Number: <span>{notification?.order.orderNumber}</span></p>
                    <p>Notification type: <span>{notification?.type}</span></p>
                    <p>Order Status: <span>{notification?.order.status}</span></p>
                </div>
                {notification?.order.rejectionReason && (
                <div className="notification_note_rejectionReason">
                    <p>Admin note: <span>{notification.order.rejectionReason}</span></p>
                </div>
                )}
                {notification?.adminMessage && (
                    <div className="notification_note">
                        <strong>Message from MazdaShop</strong>
                        <p>{notification.adminMessage}</p>
                    </div>
                )}
                <h4>View your order details to follow its progress.</h4>
            </div>
          </div>
        )}    
        </>
    )
}

export default NotificationsDetails;