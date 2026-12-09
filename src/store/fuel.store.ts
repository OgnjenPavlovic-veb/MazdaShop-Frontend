import { create } from "zustand";
import API from "../api/axios";

interface IFuel {
    _id: string;
    name: string;
}

interface ICreateFuel {
    name: string;
}

interface IUpdateFuel {
    name?: string;
}

interface fuelFilter {
    search: string
}

interface FuelState {
    fuel: IFuel[];
    loading: boolean;
    error: null | string;
    createFuel: (data: ICreateFuel) => Promise<boolean>;
    deleteFuel: (fuelId: string) => Promise<boolean>;
    updateFuel: (fuelId: string, updateData: IUpdateFuel) => Promise<boolean>;
    fuelList: (filters: fuelFilter) => void;
    clearErrors: () => void;
}

export const useFuelStore = create<FuelState>((set) => ({
    fuel: [],
    loading: false,
    error: null,

    createFuel: async (data: ICreateFuel) => {
        set({ loading: true, error: null });
        try {
            await API.post("/fuel/createFuel", data);
            set({ loading: false, error: null });
            return true;
        } catch (err: any) {
            console.log("Error in fuel store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
            return false;
        }
    },

    deleteFuel: async (fuelId: string) => {
        set({ loading: true, error: null });
        try {
            await API.delete(`/fuel/deleteFuel/${fuelId}`);
            set({ loading: false, error: null });
            return true;
        } catch (err: any) {
            console.log("Error in fuel store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
            return false;
        }
    },

    updateFuel: async (fuelId: string, updateData: IUpdateFuel) => {
        set({ loading: true, error: null });
        try {
            await API.put(`/fuel/updateFuel/${fuelId}`, updateData);
            set({ loading: false, error: null });
            return true;
        } catch (err: any) {
            console.log("Error in fuel store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
            return false;
        }
    },

    fuelList: async (filters: fuelFilter) => {
        set({ loading: true, error: null });
        try {
            const res = await API.get("/fuel/fuelList", {
                params: filters,
                paramsSerializer: {
                    indexes: null
                }
            });
            set({ loading: false, error: null, fuel: res.data.fuel });

        } catch (err: any) {
            console.log("Error in fuel store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
        }  
    }, 

    clearErrors: () =>  {
        set({ loading: false, error: null });
    }
}));
