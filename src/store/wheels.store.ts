import { create } from "zustand";
import API from "../api/axios";

interface IWheels {
    _id: string;
    name: string;
    size: number;
    price: number;
    brand: string;
}

interface ICreateWheels {
    name: string;
    size: number;
    price: number;
    brand: string;
}

interface IEditWheels {
    name?: string;
    size?: number;
    price?: number;
    brand?: string;
}

interface IWheelsFilters {
    search: string;
}

interface wheelsState {
    carWheels: IWheels[];
    loading: boolean;
    error: string | null
    wheelsList: (filters: IWheelsFilters) => void;
    createWheels: (wheelsData: ICreateWheels) => Promise<boolean>;
    deleteWheels: (wheelsId: string) => Promise<boolean>;
    editWheels: (wheelsId: string, updateData: IEditWheels) => Promise<boolean>;
    clearErrors: () => void;
}

export const useWheelsStore = create<wheelsState>((set) => ({
    carWheels: [],
    loading: false,
    error: null,

    wheelsList: async (filters: IWheelsFilters) => {
        set({ loading: true, error: null });
        try {
            const res = await API.get("/wheels/wheelsList", {
                params: filters,
                paramsSerializer: {
                   indexes: null
                }
            });
            
            set({ loading: false, error: null, carWheels: res.data.carWheels });

        } catch (err: any) {
            console.log("Error in wheels store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
        }
    },

    createWheels: async (wheelsData: ICreateWheels) => {
        set({ loading: true, error: null });
        try {
            await API.post("/wheels/createWheels", wheelsData);
            set({ loading: false, error: null });
            return true;
        } catch (err: any) {
            console.log("Error in wheels store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
            return false;
        }
    },

    deleteWheels: async (wheelsId: string) => {
        set({ loading: true, error: null });
        try {
            await API.delete(`/wheels/deleteWheels/${wheelsId}`);
            set({ loading: false, error: null });
            return true; 
        } catch (err: any) {
            console.log("Error in wheels store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
            return false;
        }
    },

    editWheels: async (wheelsId: string, updateData: IEditWheels) => {
        set({ loading: true, error: null });
        try {
            await API.put(`/wheels/editWheels/${wheelsId}`, updateData);
            set({ loading: false, error: null });
            return true;  
        } catch (err: any) {
            console.log("Error in wheels store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
            return false
        }
    },

    clearErrors: () => {
        set({ loading: false, error: null });
    }
}));