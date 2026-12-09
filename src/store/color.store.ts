import { create } from "zustand";
import API from "../api/axios";

interface IColor {
    _id: string;
    price: number;
    name: string
}

interface ICreateColor {
    price: number;
    name: string
}

interface IEditColor {
    price?: number;
    name?: string
}

interface IColorsFilters {
    search: string;
}


interface colorState {
    colors: IColor[];
    loading: boolean;
    error: string | null;
    colorList: (filters: IColorsFilters) => void;
    createColor: (colorData: ICreateColor) => Promise<boolean>;
    editColor: (colorId: string, updateData: IEditColor) => Promise<boolean>;
    deleteColor: (colorId: string) => Promise<boolean>;
    clearErrors: () => void;
} 


export const useColorSore = create<colorState>((set) => ({
    colors: [],
    loading: false,
    error: null,

    colorList: async (filters: IColorsFilters) => {
        set({ loading: true, error: null });
        try {
            const res = await API.get("/color/colorList", {
                params: filters,
                paramsSerializer: {
                   indexes: null
                }
            });

            set({ loading: false, error: null, colors: res.data.colors });

        } catch (err: any) {
            console.log("Error in color store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
        }
    },

    createColor: async (colorData: ICreateColor) => {
       set({ loading: true, error: null });
       try {
        await API.post("/color/createColor", colorData);
        set({ loading: false, error: null });
        return true;
       } catch (err: any) {
        console.log("Error in color store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    editColor: async (colorId: string, updateData: IEditColor) => {
        set({ loading: true, error: null });
        try {
            await API.put(`/color/editColor/${colorId}`, updateData);
            set({ loading: false, error: null });
            return true;

        } catch (err: any) {
            console.log("Error in color store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
              err.response?.data?.message
            });
            return false;
        }
    },

    deleteColor: async (colorId: string) => {
        set({ loading: true, error: null });
        try {
            await API.delete(`/color/deleteColor/${colorId}`)
            set({ loading: false, error: null });
            return true;  
        } catch (err: any) {
            console.log("Error in color store file.");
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