import { create } from "zustand";
import API from "../api/axios";

interface IDealership {
    _id: string;
    name: string;
    city: string;
    address: string;
    phone: string;
    email: string;
    workingHours: string;
}

interface ICreateDealership {
    name: string;
    city: string;
    address: string;
    phone: string;
    email: string;
    workingHours: string;
}

interface IDealershipData {
    name?: string;
    city?: string;
    address?: string;
    phone?: string;
    email?: string;
    workingHours?: string;
}

interface IDealershipFilters {
    search: string
}

interface IDealershipState {
    shops: IDealership[];
    loading: boolean;
    error: string | null;
    createShop: (data: ICreateDealership) => Promise<boolean>;
    deleteShop: (shopId: string) => Promise<boolean>;
    updateShop: (shopId: string, updateData: IDealershipData) => Promise<boolean>;
    shopList: (filters: IDealershipFilters) => Promise<void>;
    clearErrors: () => void;
}

export const useShopStore = create<IDealershipState>((set) => ({
    shops: [],
    loading: false,
    error: null,

    createShop: async (data: ICreateDealership) => {
       set({ loading: true, error: null });
       try {
        await API.post("/shop/createShop", data);
        set({ loading: false, error: null });
        return true;
       } catch (err: any) {
        console.log("Error in Dealership store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },
    
    deleteShop: async (shopId: string) => {
      set({ loading: true, error: null });
       try {
         await API.delete(`/shop/deleteShop/${shopId}`);
         set({ loading: false, error: null });
         return true;
       } catch (err: any) {
        console.log("Error in Dealership store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       } 
    },

    updateShop: async (shopId: string, updateData: IDealershipData) => {
      set({ loading: true, error: null });
       try {
        await API.put(`/shop/updateShop/${shopId}`, updateData);
        set({ loading: false, error: null });
        return true;

       } catch (err: any) {
        console.log("Error in Dealership store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    shopList: async (filters: IDealershipFilters) => {
       set({ loading: true, error: null });
       try {
        const res = await API.get('/shop/shopList', {
            params: filters,
            paramsSerializer: {
                indexes: null
            }
        });
        set({ loading: false, error: null, shops: res.data.shops });

       } catch (err: any) {
        console.log("Error in Dealership store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
       }
    },

    clearErrors: () => {
        set({ loading: false, error: null });
    }
}));