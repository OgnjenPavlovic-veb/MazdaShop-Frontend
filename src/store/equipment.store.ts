import { create } from "zustand";
import API from "../api/axios";

interface IEquipment {
    _id: string;
    name: string;
    description: string;
    price: number;
}

interface ICreateEquipment {
    name: string;
    description: string;
    price: number;
}

interface IEditEquipment {
    name?: string;
    description?: string;
    price?: number;
}

interface IEquipmentFilters {
    search: string;
}

interface equipmentState {
    equipments: IEquipment[];
    loading: boolean;
    error: string | null;
    equipmentList: (filters: IEquipmentFilters) => void;
    createEquipment: (equipmentData: ICreateEquipment) => Promise<boolean>;
    deleteEquipment: (equipmentId: string) => Promise<boolean>;
    editEquipment: (equipmentId: string, updateData: IEditEquipment) => Promise<boolean>;
    clearErrors: () => void;
}

export const useEquipmentStore = create<equipmentState>((set) => ({
    equipments: [],
    loading: false,
    error: null,

    equipmentList: async (filters: IEquipmentFilters) => {
       set({ loading: true, error: null });
       try {
        const res = await API.get("/equipment/equipmentList", {
            params: filters,
            paramsSerializer: {
              indexes: null
            }
        });

        set({ loading: false, error: null, equipments: res.data.equipments });

       } catch (err: any) {
        console.log("Error in equipment store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
            err.response?.data?.message
        });
       }
    },

    createEquipment: async (equipmentData: ICreateEquipment) => {
        set({ loading: true,  error: null });
        try {
            await API.post("/equipment/createEquipment", equipmentData);
            set({ loading: false, error: null });
            return true;

        } catch(err: any) {
            console.log("Error in equipment store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
              err.response?.data?.message
            });
            return false;
        }
    },

    deleteEquipment: async (equipmentId: string) => {
        set({ loading: true,  error: null });
        try {
            await API.delete(`/equipment/deleteEquipment/${equipmentId}`);
            set({ loading: false, error: null });
            return true;
        } catch(err: any) {
            console.log("Error in equipment store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
              err.response?.data?.message
            });
            return false;
        }
    },

    editEquipment: async (equipmentId: string, updateData: IEditEquipment) => {
        set({ loading: true,  error: null });
        try {
            await API.put(`/equipment/editEquipment/${equipmentId}`, updateData);
            set({ loading: false, error: null });
            return true;

        } catch(err: any) {
            console.log("Error in equipment store file.");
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
