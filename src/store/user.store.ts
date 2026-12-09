import { create } from "zustand";
import API from "../api/axios";

interface IUser {
    firstName: string;
    lastName: string;
    email: string;
    role: "user" | "admin";
    orders?: [];
}

interface IUserUpdate {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
}

interface userState {
    user: IUser | null;
    loading: boolean;
    isLoggedIn: boolean;
    token: string | null;
    error: string | null;
    register: (
        firstName: string,
        lastName: string,
        email: string,
        password: string,
        passwordConfirm: string
    ) => Promise<boolean>;
    login: (
        email: string,
        password: string
    ) => Promise<boolean>;
    updateProfile: (userId: string, data: IUserUpdate) => Promise<boolean>;
    changePassword: (
        userId: string, 
        currentPassword: string, 
        newPassword: string, 
        passwordConfirm: string
    ) => Promise<boolean>;
    loguot: () => void;
    me: () => Promise<void>;
    clearErrors: () => void;
}

export const useUserStore = create<userState>((set) => ({
    user: null,
    loading: false,
    error: null,
    isLoggedIn: !!localStorage.getItem("token"),
    token: localStorage.getItem("token") || null,
    

    register: async (
        firstName: string,
        lastName: string,
        email: string,
        password: string,
        passwordConfirm: string
    ) => {
        set({ loading: true, error: null });
        try {
            const res = await API.post("/user/register", {
                firstName, lastName, email, password, passwordConfirm
           });
            const { user, token } = res.data;
            localStorage.setItem("token", token);
            set({
                user,
                token,
                isLoggedIn: true,
                loading: false,
                error: null,
            });
            return true;

        } catch (err: any) {
            console.log("Register error in store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
                err.response?.data?.message
            });
            return false;
        }
    },

    login: async (
        email: string,
        password: string
    ) => {
      set({ loading: true, error: null });
      try {
        const res = await API.post("/user/login", {
            email, password
        });
        const { user, token } = res.data;
        localStorage.setItem("token", token);

        set({
            user,
            token,
            isLoggedIn: true,
            loading: false,
            error: null
        });
        return true;

      } catch (err: any) {
        console.log("Login error in store file.");
        set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
             err.response?.data?.message
         });
        return false;
      }
    },

    loguot: () => {
        localStorage.removeItem("token");
        set({ loading: false, error: null, user: null, token: null, isLoggedIn: false });
    },

    me: async () => {
        set({ loading: true, error: null });
        try {
            const res = await API.get("/user/me");
            set({
                loading: false,
                error: null,
                isLoggedIn: true,
                user: res.data
            });
        } catch (err: any) {
            console.log("Me function error in store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
                err.response?.data?.message
            });
            localStorage.removeItem("token");
        }
    },

    updateProfile: async (userId: string, data: IUserUpdate) => {
       set({ loading: true, error: null });
       try {
          const res = await API.put(`/user/updateProfile/${userId}`, data);
          set({ loading: false, error: null, user: res.data.user || res.data });
          return true;

       } catch (err: any) {
          console.log("UpdateProfile function error in store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
                err.response?.data?.message
            });
            return false;
       }
    },

    changePassword: async (
        userId: string, 
        currentPassword: string, 
        newPassword: string, 
        passwordConfirm: string
    ) =>  {
     set({ loading: true, error: null });
       try {
        await API.put(`/user/changePassword/${userId}`, {
            currentPassword, newPassword, passwordConfirm
        });
        set({ loading: false, error: null });
        return true;
       } catch (err: any) {
          console.log("ChangePassword function error in store file.");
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