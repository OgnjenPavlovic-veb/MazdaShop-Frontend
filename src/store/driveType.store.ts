import { create } from "zustand";
import API from "../api/axios";

interface IDriveType {
    _id: string;
    name: string;
}

interface ICreateDriveType {
    name: string
}

interface IUpdateDriveType {
    name?: string
}

interface IDriveTypeFilter {
    search: string
}

interface DriveTypeState {
    driveType: IDriveType[];
    loading: boolean;
    error: null | string;
    createDriveType: (data: ICreateDriveType) => Promise<boolean>;
    deleteDriveType: (driveTypeId: string) => Promise<boolean>;
    updateDriveType: (driveTypeId: string, updateData: IUpdateDriveType) => Promise<boolean>;
    driveTypeList: (filters: IDriveTypeFilter) => void;
    clearErrors: () => void;
}

export const useDriveTypeStore = create<DriveTypeState>((set) => ({
    driveType: [],
    loading: false,
    error: null,

    createDriveType: async (data: ICreateDriveType) => {
       set({ loading: true, error: null });
       try {
        await API.post("/driveType/createDriveType", data);
        set({ loading: false, error: null });
        return true;

       } catch (err: any) {
        console.log("Error in DriveType store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    deleteDriveType: async (driveTypeId: string) => {
        set({ loading: true, error: null });
       try {
        await API.delete(`/driveType/deleteDriveType/${driveTypeId}`);
        set({ loading: false, error: null });
        return true;

       } catch (err: any) {
        console.log("Error in DriveType store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    updateDriveType: async (driveTypeId: string, updateData: IUpdateDriveType) => {
       set({ loading: true, error: null });
       try {
        await API.put(`/driveType/updateDriveType/${driveTypeId}`, updateData);
        set({ loading: false, error: null });
        return true;
       } catch (err: any) {
        console.log("Error in DriveType store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
        return false;
       }
    },

    driveTypeList: async (filters: IDriveTypeFilter) => {
      set({ loading: true, error: null });
       try {
        const res = await API.get("/driveType/driveTypeList", {
            params: filters,
            paramsSerializer: {
                indexes: null
            }
        });
        set({ loading: false, error: null, driveType: res.data.driveType });
       } catch (err: any) {
        console.log("Error in DriveType store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.message
        });
       }
    },

    clearErrors: () => {
        set({ loading: false, error: null });
    }
}));