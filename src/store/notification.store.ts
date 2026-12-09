import { create } from "zustand";
import API from "../api/axios";

export type NotificationType =
    | "Order Created"
    | "Order Confirmed"
    | "Order Rejected"
    | "Order Processing"
    | "Order ReadyForPickup"
    | "Order Completed"
    | "Order Cancelled";

interface IDealershipSnapshot {
    name: string;
    city: string;
    address: string;
    phone: string;
    email: string;
}

interface INotificationOrder {
    _id: string;
    orderNumber: string;
    status: string;
    email: string;
    phone: string;
    rejectionReason?: string;
    dealershipSnapshot: IDealershipSnapshot;
}    

interface INotification {
    _id: string; 
    user: string,
    order: INotificationOrder,
    title: string;
    message: string;
    adminMessage?: string;
    type: NotificationType;
    isRead: boolean;
    readAt?: string | null;
    createdAt: string;
    updatedAt: string;
    email: {
        sent: boolean;
        sentAt?: string | null,
        error?: string;
    }
}


interface INotificationState {
    notifications: INotification[];
    loading: boolean;
    error: string | null;
    getMyNotifications: () => Promise<boolean>;
    markAllNotificationsAsRead: () => Promise<boolean>;
    markNotificationAsRead: (notificationId: string) => Promise<boolean>;
    clearErrors: () => void;
}

export const useNotificationStore = create<INotificationState>((set) => ({
    notifications: [],
    loading: false,
    error: null,

    getMyNotifications: async () => {
       set({ loading: true, error: null });
       try {
        const res = await API.get("/notification/getMyNotifications");
        set({ loading: false, error: null, notifications: res.data.notifications });
        return true;

       } catch (err: any) {
         console.log("Error in Notification store file.");
         set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
         });
         return false;
       }
    },

    markAllNotificationsAsRead: async () => {
       set({ loading: true, error: null });
       try {
         await API.patch("/notification/markAllNotificationsAsRead");
         set((state) => ({ loading: false, error: null, notifications: state.notifications.map((notification) => ({
          ...notification, isRead: true, readAt: notification.isRead ? notification.readAt : new Date().toISOString()}))
            }));
        return true;

       } catch (err: any) {
         console.log("Error in Notification store file.");
         set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
         });
         return false;
       } 
    },

    markNotificationAsRead: async (notificationId: string) => {
       set({ loading: true, error: null });
       try {
       const res = await API.patch(`/notification/markNotificationAsRead/${notificationId}`);
        set((state) => ({ loading: false, error: null,
            notifications: state.notifications.map((notification) =>
            notification._id === notificationId ? res.data.notification: notification)
        }));
        return true;

       } catch (err: any) {
         console.log("Error in Notification store file.");
         set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
         });
         return false;
       }
    },

    clearErrors: () => {
        set({ loading: false, error: null });
    }
}));