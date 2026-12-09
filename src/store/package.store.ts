import { create } from "zustand";
import API from "../api/axios";

interface IEquipment {
    _id: string;
    name: string;
    description: string;
    price: number;
}

interface IPackage {
    _id: string;
    name: string;
    description: string;
    equipment: (string | IEquipment)[];
    price: number;
}

interface ICreatePackage {
    name: string;
    description: string;
    equipment: string[];
    price: number;
}

interface IEditPackage {
    name?: string;
    description?: string;
    equipment?: string[];
    price?: number;
}

interface IPackageFilters {
    search: string;
}

interface packageState {
    packages: IPackage[];
    loading: boolean;
    error: string | null;
    packageList: (filters: IPackageFilters) => void;
    createPackage: (packageData: ICreatePackage) => Promise<boolean>;
    deletePackage: (packageId: string) => Promise<boolean>;
    editPackage: (packageId: string, updateData: IEditPackage) => Promise<boolean>; 
    clearErrors: () => void;
}

export const usePackageStore = create<packageState>((set) => ({
    packages: [],
    loading: false,
    error: null,

    packageList: async (filters: IPackageFilters) => {
       set({ loading: true, error: null });
       try {
        const res = await API.get("/package/packageList", {
            params: filters,
            paramsSerializer: {
               indexes: null
            }
        });

        set({ loading: false, error: null, packages: res.data.packages });

       } catch (err: any) {
        console.log("Error in package store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
       }
    },

    createPackage: async (packageData: ICreatePackage) => {
        set({ loading: true, error: null });
        try {
            await API.post("/package/createPackage", packageData);
            set({ loading: false, error: null });
            return true;
        } catch (err: any) {
            console.log("Error in package store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
            return false;
        }
    },

    deletePackage: async (packageId: string) => {
        set({ loading: true, error: null });
        try {
            await API.delete(`/package/deletePackage/${packageId}`);
            set({ loading: false, error: null });
            return true;
        } catch (err: any) {
            console.log("Error in package store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
            return false;
        }
    },

    editPackage: async (packageId: string, updateData: IEditPackage) => {
        set({ loading: true, error: null });
        try {
            await API.put(`/package/editPackage/${packageId}`, updateData);
            set({ loading: false, error: null });
            return true;

        } catch (err: any) {
            console.log("Error in package store file.");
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