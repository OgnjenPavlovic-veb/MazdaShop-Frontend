import "../css.files/notificationsCss/notifications.css";
import { useNotificationStore } from "../store/notification.store";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Notifications = () => {

    const { getMyNotifications, loading, clearErrors, markAllNotificationsAsRead, markNotificationAsRead, notifications } = useNotificationStore() 
    const navigate = useNavigate();
    const unreadCount = useNotificationStore(
        state => state.notifications.filter(
            notification => !notification.isRead
        ).length
    );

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
        <div className="notifications_container">
            <div className="notifications_page">

                <div className="notifications_header">
                    <h1>Notifications</h1>
                    <div className="notifications_secend_header">
                       <p>Unread Notifications: <span>{unreadCount}</span></p>
                       <button onClick={markAllNotificationsAsRead}>Mark All Notifications As Read</button>
                    </div>
                </div>

                <div className="notifications_list">
                    {notifications.map((item) => (
                        <div className={`notifications_box ${!item.isRead ? "unread" : "read"}`}
                         key={item._id} 
                         onClick={() => {navigate(`/notificationsDetails/${item._id}`); markNotificationAsRead(item._id)}}>
                            <div className="isRead_mark">
                                <div className="messanger">
                                <strong>MazdaShop</strong>
                                <p>Order Number: <span>{item.order.orderNumber}</span></p>
                                </div>
                                {!item.isRead && (
                                    <p className="new_notification">New</p>
                                )}
                            </div>
                            <p><span>{item.title}</span></p>
                            <div className="notifications_box_botton">
                                <p>Order Status: <span>{item.order.status}</span></p>
                                <p>{new Date(item.createdAt).toLocaleString("sr-RS", {
                                    day: "2-digit",
                                    month: "2-digit",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit"
                                })}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        )}
        </>
    )
}

export default Notifications;