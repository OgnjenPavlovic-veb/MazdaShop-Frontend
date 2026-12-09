import { create } from "zustand";
import API from "../api/axios";

interface ICategory {
    _id: string;
    name: string;
    isActive: boolean;
}

interface ICreateCategory {
    name: string;
}

interface IEditCategory {
    name?: string;
}

interface ICategoryFilters {
    search: string;
}

interface categoryState {
    categories: ICategory[];
    loading: boolean;
    error: string | null;
    categoryList: (filters: ICategoryFilters) => void;
    createCategory: (categoryData: ICreateCategory) => Promise<boolean>;
    deleteCategory: (categoryId: string) => Promise<boolean>;
    editCategory: (categoryId: string, updateData: IEditCategory) => Promise<boolean>;
    clearErrors: () => void;
}

export const useCategoryStore = create<categoryState>((set) => ({
    categories: [],
    loading: false,
    error: null,

    categoryList: async (filters: ICategoryFilters) => {
       set({ loading: true, error: null });
       try {
        const res = await API.get("/category/categoryList", {
            params: filters,
            paramsSerializer: {
              indexes: null
            }
        });

        set({ loading: false, error: null, categories: res.data.categories });

       } catch (err: any) {
         console.log("Error in category store file.");
         set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
            err.response?.data?.message 
         });
       }
    },

    createCategory: async (categoryData: ICreateCategory) => {
        set({ loading: true, error: null });
        try {
            await API.post("/category/createCategory", categoryData);
            set({ loading: false, error: null });
            return true;

        } catch (err: any) {
            console.log("Error in category store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
                err.response?.data?.message 
            });
            return false;
        }
    },

    deleteCategory: async (categoryId: string) => {
        set({ loading: true, error: null });
        try {
            await API.delete(`/category/deleteCategory/${categoryId}`);
            set({ loading: false, error: null });
            return true;
        } catch (err: any) {
            console.log("Error in category store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
                err.response?.data?.message 
            });
            return false;
        }
    },

    editCategory: async (categoryId: string, updateData: IEditCategory) => {
        set({ loading: true, error: null });
        try {
            await API.put(`/category/editCategory/${categoryId}`, updateData);
            set({ loading: false, error: null });
            return true;

        } catch (err: any) {
            console.log("Error in category store file.");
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