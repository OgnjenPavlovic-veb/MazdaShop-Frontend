import { create } from "zustand";
import API from "../api/axios";

export type OrderStatus =
    | "Pending"
    | "Confirmed"
    | "Processing"
    | "ReadyForPickup"
    | "Completed"
    | "Cancelled"
    | "Rejected";


interface IOrderItems {
    _id: string;
    car: string;
    carModel: string;
    image: string;
    price: number;
    quantity: number;
}

interface ICustomerSnapshot {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
}

interface IDealershipSnapshot {
    name: string;
    city: string;
    address: string;
    phone: string;
    email: string;
}

interface IStatusHistory {
    status: OrderStatus;
    note?: string;
    changedBy?: string;
    changedAt: string;
}

interface IOrder {
    _id: string;
    orderNumber: string;
    user: string;
    dealership: string;
    customer: ICustomerSnapshot;
    dealershipSnapshot: IDealershipSnapshot;
    items: IOrderItems[];
    totalPrice: number;
    pickupDate: string;
    customerNote?: string;
    termsAccepted: boolean;
    termsAcceptedAt: string;
    termsVersion: string;
    status: OrderStatus;
    statusHistory: IStatusHistory[];
    rejectionReason?: string;
    cancellationReason?: string;
    createdAt: Date;
}

interface ICreateOrderData {
    customer: ICustomerSnapshot;
    dealership: string;
    pickupDate: string;
    customerNote?: string;
    termsAccepted: boolean;
}

interface ICancelMyOrderData {
    cancellationReason: string;
}

interface IUpdateOrderStatusData {
    status: OrderStatus;
    note?: string;
    rejectionReason?: string;
}

interface IOrderFilter {
    search?: string;
    dealership?: string[];
    status?: OrderStatus | OrderStatus[];
    from?: string;
    to?: string;
    page?: number;
    limit?: number;
}

interface IOrderPagination {
    currentPage: number;
    totalPages: number;
    totalOrders: number;
    limit: number;
}

interface IOrderState {
    orders: IOrder[];
    order: IOrder | null;
    pagination: IOrderPagination | null;
    loading: boolean;
    error: string | null;
    createOrder: (orderData: ICreateOrderData) => Promise<boolean>;
    cancelMyOrder: (orderId: string, cancelMyOrderData: ICancelMyOrderData) => Promise<boolean>;
    updateOrderStatus: (orderId: string, updateOrderData: IUpdateOrderStatusData) => Promise<boolean>;
    getAllOrders: (filter: IOrderFilter) => Promise<void>;
    getMyOrders: (filter: IOrderFilter) => Promise<void>;
    getOrderDetails: (orderId: string) => Promise<boolean>;
    getAdminOrderDetails: (orderId: string) => Promise<boolean>;
    clearErrors: () => void;
}

export const useOrderStore = create<IOrderState>((set) => ({
    orders: [],
    order: null,
    pagination: null,
    loading: false,
    error: null,

    createOrder: async (orderData: ICreateOrderData) => {
       set({ loading: true, error: null });
       try {
        const res = await API.post("/order/createOrder", orderData);
        set({ loading: false, error: null, order: res.data.createdOrder });
        return true;
       } catch (err: any) {
        console.log("Error in order store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    cancelMyOrder: async (orderId: string, cancelMyOrderData: ICancelMyOrderData) => {
       set({ loading: true, error: null });
       try {
        const res = await API.put(`/order/cancelMyOrder/${orderId}`, cancelMyOrderData);
        set({ loading: false, error: null, order: res.data.cancelledOrder });
        return true;
       } catch (err: any) {
        console.log("Error in order store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    updateOrderStatus: async (orderId: string, updateOrderData: IUpdateOrderStatusData) => {
       set({ loading: true, error: null });
       try {
        const res = await API.put(`/order/updateOrderStatus/${orderId}`, updateOrderData);
        set({ loading: false, error: null, order: res.data.updatedOrder });
        return true;
       } catch (err: any) {
        console.log("Error in order store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    getAllOrders: async (filter: IOrderFilter) => {
       set({ loading: true, error: null });
       try {
        const res = await API.get("/order/getAllOrders", {
            params: filter,
            paramsSerializer: {
                indexes: null
            }
        });
        set({ loading: false, error: null, orders: res.data.orders, pagination: res.data.pagination });
       
       } catch (err: any) {
        console.log("Error in order store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
       }
    },

    getMyOrders: async (filter: IOrderFilter) => {
       set({ loading: true, error: null });
       try {
        const res = await API.get("/order/getMyOrders", {
            params: filter,
            paramsSerializer: {
                indexes: null
            }
        });
        set({ loading: false, error: null, orders: res.data.orders, pagination: res.data.pagination });
     
       } catch (err: any) {
        console.log("Error in order store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
       } 
    },

    getOrderDetails: async (orderId: string) => {
       set({ loading: true, error: null });
       try {
        const res = await API.get(`/order/getOrderDetails/${orderId}`);
        set({ loading: false, error: null, order: res.data.order });
        return true;
       } catch (err: any) {
        console.log("Error in order store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    getAdminOrderDetails: async (orderId: string) => {
        set({ loading: true, error: null });
        try {
            const res = await API.get(`/order/getAdminOrderDetails/${orderId}`);
            set({ loading: false, error: null, order: res.data.order });
            return true;

        } catch (err: any) {
            console.log("Error in order store file.");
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

