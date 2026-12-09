import { create } from "zustand";
import API from "../api/axios";

interface IPopulatedField {
    _id: string;
    name: string;
}

interface ICar {
    _id: string;
    carModel: string;
    description: string;
    carPackage: IPopulatedField | string[];
    price: number;
    interior: string;
    color: string;
    wheels: string;
    stock: number;
    images: string[];
    fuel: string;
    driveType: string;
    engine: string;
    year: number;
    horsepower: string;
    category: IPopulatedField | string;
}

interface ICreateCarModel {
    carModel: string;
    description: string;
    carPackage: string;
    price: number;
    interior: string;
    color: string;
    wheels: string;
    stock: number;
    images: File[];
    category: string;
    fuel: string;
    driveType: string;
    engine: string;
    year: number;
    horsepower: string;
}

interface IEditCarModel {
    carModel?: string;
    description?: string;
    carPackage?: string;
    price?: number;
    interior?: string;
    color?: string;
    wheels?: string;
    stock?: number;
    images?: File[];
    category?: string;
    existingImages?: string[];
    fuel?: string;
    driveType?: string;
    engine?: string;
    year?: number;
    horsepower?: string;
}

interface ICarFilters {
    search: string;
    categories: string;
    colors: string;
    wheels: string;
    interior: string;
    carPackage: string;
    carFuel: string;
    carDriveType: string;
}

interface carState {
    car: ICar[],
    loading: boolean,
    error: string | null,
    createCarModel: (carData: ICreateCarModel) => Promise<boolean>;
    deleteCarModel: (carId: string) => Promise<boolean>;
    carModelsList: (filters: ICarFilters) => void;
    editCarModel: (carId: string, updateData: IEditCarModel) => Promise<boolean>; 
    clearErrors: () => void;
}

export const useCarSore = create<carState>((set) => ({
    car: [],
    loading: false,
    error: null,

    createCarModel: async (carData: ICreateCarModel) => {
        set({ loading: true, error: null });
        try {
            const formData = new FormData();

            formData.append("carModel", carData.carModel);
            formData.append("description", carData.description);
            formData.append("carPackage", carData.carPackage);
            formData.append("price", carData.price.toString());
            formData.append("interior", carData.interior);
            formData.append("color", carData.color);
            formData.append("wheels", carData.wheels);
            formData.append("stock", carData.stock.toString());
            formData.append("category", carData.category);
            formData.append("year", carData.year.toString());
            formData.append("horsepower", carData.horsepower);
            formData.append("engine", carData.engine);
            formData.append("driveType", carData.driveType);
            formData.append("fuel", carData.fuel);
            
            carData.images.forEach((image) =>
                formData.append("images", image) 
            );

            await API.post("/car/createCarModel", formData);

            set({ loading: false, error: null, });
            return true;

        } catch (err: any) {
            console.log("Error in car store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
                err.response?.data?.message
            });
            return false
        }
    },

    deleteCarModel: async (carId: string) => {
       set({ loading: true, error: null });
        try {
            await API.delete(`/car/deleteCarModel/${carId}`);

            set({ loading: false, error: null, });
            return true;

        } catch (err: any) {
            console.log("Error in car store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
                err.response?.data?.message
            });
            return false
        }
    },

    carModelsList: async (filters: ICarFilters) => {
       set({ loading: true, error: null });
        try {
            const res = await API.get("/car/carModelsList", {
                params: filters,
                paramsSerializer: {
                   indexes: null
                }
            });

            set({
                loading: false,
                error: null,
                car: res.data.cars
            });
       
        } catch (err: any) {
            console.log("Error in car store file.");
            set({ loading: false, error: err.response?.data?.errors?.[0]?.msg || 
                err.response?.data?.message
            });
        } 
    },

    editCarModel: async (carId: string, updateData: IEditCarModel) => {
       set({ loading: true, error: null });
       try {
        const formData = new FormData();

        if (updateData.carModel !== undefined) {
            formData.append("carModel", updateData.carModel)
        }

        if (updateData.description !== undefined) {
            formData.append("description", updateData.description)
        }

        if (updateData.price !== undefined) {
            formData.append("price", updateData.price.toString())
        }

        if (updateData.carPackage !== undefined) {
            formData.append("carPackage", updateData.carPackage)
        }

        if (updateData.interior !== undefined) {
            formData.append("interior", updateData.interior)
        }

        if (updateData.color !== undefined) {
            formData.append("color", updateData.color);
        }

        if (updateData.wheels !== undefined) {
            formData.append("wheels", updateData.wheels)
        }

        if (updateData.category !== undefined) {
            formData.append("category", updateData.category)
        }

        if (updateData.stock !== undefined) {
            formData.append("stock", updateData.stock.toString())
        }

        if (updateData.year !== undefined) {
            formData.append("year", updateData.year.toString())
        }

        if (updateData.horsepower !== undefined) {
            formData.append("horsepower", updateData.horsepower)
        }

        if (updateData.engine !== undefined) {
            formData.append("engine", updateData.engine);
        }

        if (updateData.fuel !== undefined) {
            formData.append("fuel", updateData.fuel)
        }

        if (updateData.driveType !== undefined) {
            formData.append("driveType", updateData.driveType)
        }

        if (updateData.existingImages !== undefined) {
            formData.append("existingImages", JSON.stringify(updateData.existingImages ?? []))
        }

        if (updateData.images) {
            updateData.images.forEach((image) => 
                formData.append("images", image)
            )
        }

        await API.put(`/car/editCarModel/${carId}`, formData);

        set({ loading: false, error: null });
        return true; 
 
       } catch (err: any) {
        console.log("Error in car store file");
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