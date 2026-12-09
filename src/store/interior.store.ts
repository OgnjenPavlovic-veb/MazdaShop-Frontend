import { create } from "zustand";
import API from "../api/axios";

interface IColorObject {
    _id: string;
    name: string;
    price: number;
}

interface IInterior {
    _id: string;
    name: string;
    colors: (IColorObject | string)[];
    price: number;
    material: string;
}

interface ICreateInterior {
    name: string;
    colors: string[];
    price: number;
    material: string;
}

interface IEditInterior {
    name?: string;
    colors?: string[];
    price?: number;
    material?: string;
}

interface IInteriorFilters {
    search: string;
}

interface interiorState {
    interiors: IInterior[];
    loading: boolean;
    error: string | null;
    interiorList: (filters: IInteriorFilters) => void;
    createInterior: (interiorData: ICreateInterior) => Promise<boolean>;
    deleteInterior: (interiorId: string) => Promise<boolean>;
    ediiInterior: (interiorId: string, updateData: IEditInterior) => Promise<boolean>;
    clearErrors: () => void;
}

export const useInteriorStore = create<interiorState>((set) => ({
    interiors: [],
    loading: false,
    error: null,

    interiorList: async (filters: IInteriorFilters) => {
       set({ loading: true, error: null });
       try {
        const res = await API.get("/interior/interiorList", {
          params: filters,
          paramsSerializer: {
             indexes: null
          }
        });

        set({ loading: false, error: null, interiors: res.data.interiors });

       } catch (err: any) {
          console.log("Error in interior store file.");
          set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
            err.response?.data?.message
          });
       }
    },

    createInterior: async (interiorData: ICreateInterior) => {
      set({ loading: true, error: null });
      try {
        await API.post("/interior/createInterior", interiorData);
        set({ loading: false, error: null });
        return true;

      } catch (err: any) {
          console.log("Error in interior store file.");
          set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
            err.response?.data?.message
          });
          return false;
      }
    },

    deleteInterior: async (interiorId: string) => {
      set({ loading: true, error: null });
      try {
        await API.delete(`/interior/deleteInterior/${interiorId}`);
        set({ loading: false, error: null });
        return true;
      } catch (err: any) {
          console.log("Error in interior store file.");
          set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
            err.response?.data?.message
          });
          return false;
      }
    },

    ediiInterior: async (interiorId: string, updateData: IEditInterior) => {
      set({ loading: true, error: null });
      try {
        await API.put(`/interior/ediiInterior/${interiorId}`, updateData);
        set({ loading: false, error: null });
        return true;

      } catch (err: any) {
          console.log("Error in interior store file.");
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