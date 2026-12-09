import { create } from "zustand";
import API from "../api/axios";

interface ICartCar {
    _id: string;
    carModel: string;
    price: number;
    stock: number;
    images: string[];
}

interface ICartItems {
    car: ICartCar;
    quantity: number;
}

interface ICart {
    _id: string;
    user: string;
    items: ICartItems[];
}

interface ICartState {
    cart: ICart | null;
    loading: boolean;
    error: null | string;
    addToCart: (carId: string, quantity?: number) => Promise<boolean>;
    updateCart: (carId: string, quantity: number) => Promise<boolean>;
    getMyCart: () => Promise<void>;
    removeFromCart: (carId: string) => Promise<boolean>;
    clearCart: () => Promise<boolean>;
    clearErrors: () => void;
}

export const useCartStore = create<ICartState>((set, get) => ({
    cart: null,
    loading: false,
    error: null,

    addToCart: async (carId: string, quantity?: number) => {
       set({ loading: true, error: null });
       try {
        await API.put("/cart/addToCart", { carId, quantity });
        const res = await API.get("/cart/getMyCart");
        set({ loading: false, error: null, cart: res.data.cart });
        return true;
       } catch (err: any) {
        console.log("Error in cart store file");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    updateCart: async (carId: string, quantity: number) => {
       set({ loading: true, error: null });
       try {
        await API.put(`/cart/updateCart/${carId}`, { quantity });
        const res = await API.get("/cart/getMyCart");
        set({ loading: false, error: null, cart: res.data.cart });
        return true;

       } catch (err: any) {
        console.log("Error in cart store file");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    getMyCart: async () => {
       set({ loading: true, error: null });
       try {
        const res = await API.get("/cart/getMyCart");
        set({ loading: false, error: null, cart: res.data.cart });

       } catch (err: any) {
        console.log("Error in cart store file");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
       }
    },

    removeFromCart: async (carId: string) => {
       set({ loading: true, error: null });
       try {
        await API.delete(`/cart/removeFromCart/${carId}`);
        const res = await API.get("/cart/getMyCart");
        set({ loading: false, error: null, cart: res.data.cart });
        return true;

       } catch (err: any) {
        console.log("Error in cart store file");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    clearCart: async () => {
     set({ loading: true, error: null });
       try {
        await API.delete("/cart/clearCart");
        set({ loading: false, error: null, cart: { ...get().cart!, items: []} });
        return true;
       } catch (err: any) {
        console.log("Error in cart store file");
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