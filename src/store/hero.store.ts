import { create } from "zustand";
import API from "../api/axios";

interface IHeroImage {
     _id: string;
     imageUrl: string;
}

interface IheroImageState {
    heroImages: IHeroImage[];
    loading: boolean;
    error: null | string;
    getHeroImages: () => void;
    addNewHeroImage: (imageFile: File) => Promise<boolean>;
    deleteHeroImage: (heroImageId: string) => Promise<boolean>;
    clearErrors: () => void;
}

export const useHeroStore = create<IheroImageState>((set) => ({
    heroImages: [],
    loading: false, 
    error: null,

    getHeroImages: async () => {
         set({ loading: false, error: null });
         try {
            const res =  await API.get("/hero/getHeroImages");
            set({ loading: false, error: null, heroImages: res.data.heroImages });

         } catch (err: any) {
            console.log("Error in hero store file.", err);
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
         }
    },

    addNewHeroImage: async (imageFile: File) => {
        set({ loading: false, error: null });
        try {
            const formData = new FormData();
            formData.append("image", imageFile);
         
            await API.post("/hero/addNewHeroImage", formData);
            set({ loading: false, error: null });
            return true;

        } catch (err: any) {
            console.log("Error in hero store file.", err);
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message
            });
            return false;
        }
    },

    deleteHeroImage: async (heroImageId: string) => {
        set({ loading: false, error: null });
        try {
            await API.delete(`/hero/deleteHeroImage/${heroImageId}`);
            set({ loading: false, error: null });
            return true;

        } catch (err: any) {
            console.log("Error in hero store file.", err);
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