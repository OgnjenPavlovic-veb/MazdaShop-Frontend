import "../css.files/carList.css";
import { useCarSore } from "../store/car.store";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { useWheelsStore } from "../store/wheels.store";
import { usePackageStore } from "../store/package.store";
import { useColorSore } from "../store/color.store";
import { useInteriorStore } from "../store/interior.store";
import { useCategoryStore } from "../store/category.store";
import { useFuelStore } from "../store/fuel.store";
import { useDriveTypeStore } from "../store/driveType.store";

const CarList = () => {
    const navigate = useNavigate();
 
    const { carModelsList, loading, error, clearErrors, car, deleteCarModel } = useCarSore();
    const { categoryList, categories } = useCategoryStore();
    const { colorList, colors } = useColorSore();
    const { interiorList, interiors } = useInteriorStore();
    const { packageList, packages } = usePackageStore();
    const { wheelsList, carWheels } = useWheelsStore();
    const { fuelList, fuel } = useFuelStore();
    const { driveTypeList, driveType } = useDriveTypeStore();

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
    const [selectedColor, setSelectedColor] = useState<string[]>([]);
    const [selectedInterior, setSelectedInterior] = useState<string[]>([]);
    const [selectedPackage, setSelectedPackage] = useState<string[]>([]);
    const [selectedWheels, setSelectedWheels] = useState<string[]>([]);
    const [selectedFuel, setSelectedFuel] = useState<string[]>([]);
    const [selectedDriveType, setSelectedDriveType] = useState<string[]>([]);
    
    useEffect(() => {
        clearErrors();
        categoryList({ search });
        colorList({ search });
        interiorList({ search });
        packageList({ search });
        wheelsList({ search });
        fuelList({ search });
        driveTypeList({ search });
    },[]);

    useEffect(() => {
     const time = setTimeout(() => {
       carModelsList({
        search,
        categories: selectedCategory.join(","),
        colors: selectedColor.join(","),
        wheels: selectedWheels.join(","),
        interior: selectedInterior.join(","),
        carPackage: selectedPackage.join(","),
        carFuel: selectedFuel.join(","),
        carDriveType: selectedDriveType.join(",")
         });
        }, 400);
        return () => clearTimeout(time); 
       }, [
        search,
        selectedCategory,
        selectedColor,
        selectedInterior,
        selectedPackage,
        selectedWheels,
        selectedFuel,
        selectedDriveType
    ]);
    

    const categoryOptions = categories.map((item) => ({
        value: item._id,
        label: `${item.name}`
     }));

    const colorOptions = colors.map((item) => ({
        value: item._id,
        label: `${item.name}`
    }));
    
    const interiorOptions = interiors.map((item) => ({
        value: item._id,
        label: `${item.name}`
    }));

    const packageOptions = packages.map((item) => ({
        value: item._id,
        label: `${item.name}`
    }));

    const wheelsOptions = carWheels.map((item) => ({
        value: item._id,
        label: `${item.name}`
    }));

    const fuelOptions = fuel.map((item) => ({
        value: item._id,
        label: `${item.name}`
    }));

    const driveTypeOptions = driveType.map((item) => ({
        value: item._id,
        label: `${item.name}`
    }));

    const handleDeleteCarModel = async (e: React.FormEvent, carId: string) => {
        e.preventDefault()

        const success = await deleteCarModel(carId);

        if (success) {
            clearErrors();
            console.log("Car deleted.");
            carModelsList({
            search,
            categories: selectedCategory.join(","),
            colors: selectedColor.join(","),
            wheels: selectedWheels.join(","),
            interior: selectedInterior.join(","),
            carPackage: selectedPackage.join(","),
            carFuel: selectedFuel.join(","),
            carDriveType: selectedDriveType.join(",")
        });
        } else {
            console.log("Car delete function failed.");
        }
    }

    return (
        <>
        <div className="carList_container">
            <div className="carList_header">
                <h2>List of cars</h2>
                {error && ( <p>{error}</p>)}
                <div className="search_div">
                    <input type="text" placeholder="Search..." value={search}
                    onChange={(e) => setSearch(e.target.value)}/>
                </div>
                <div className="filters_container">
                   <h3>Filters:</h3>

                   <div className="selectList_div">
                    <label>Fuel</label>
                    <Select options={fuelOptions} isMulti
                    onChange={(fuel) => setSelectedFuel(fuel ? fuel.map((item) => item.value) : [])}
                    isClearable placeholder="Select fuel..."/>
                   </div>

                   <div className="selectList_div">
                    <label>Drive Type</label>
                    <Select options={driveTypeOptions} isMulti
                    onChange={(drive) => setSelectedDriveType(drive ? drive.map((item) => item.value) : [])}
                    isClearable placeholder="Select fuel..."/>
                   </div>

                   <div className="selectList_div">
                     <label>Equipment package</label>
                      <Select options={packageOptions} isMulti
                      onChange={(packageOptions) => setSelectedPackage(packageOptions ? packageOptions.map((item) => item.value) : [])} 
                      isClearable placeholder="Select package..."/>
                   </div>

                   <div className="selectList_div">
                     <label>Color</label>
                      <Select options={colorOptions} isMulti
                      onChange={(colorOptions) => setSelectedColor(colorOptions ? colorOptions.map((item) => item.value) : [])}
                      isClearable placeholder="Select color..."/>
                   </div>

                   <div className="selectList_div">
                     <label>Interior</label>
                      <Select options={interiorOptions} isMulti
                      onChange={(interiorOptions) => setSelectedInterior(interiorOptions ? interiorOptions.map((item) => item.value) : [])}
                      isClearable placeholder="Select interior..."/>
                   </div>

                   <div className="selectList_div">
                     <label>Car category</label>
                      <Select options={categoryOptions} isMulti
                      onChange={(categoryOptions) => setSelectedCategory(categoryOptions ? categoryOptions.map((item) => item.value) : [])}
                      isClearable placeholder="Select category..."/>
                   </div>

                   <div className="selectList_div">
                     <label>Wheels</label>
                      <Select options={wheelsOptions} isMulti
                      onChange={(wheelsOptions) => setSelectedWheels(wheelsOptions ? wheelsOptions.map((item) => item.value) : [])}
                      isClearable placeholder="Select wheels..."/>
                   </div>
                </div>
            </div>

            <div className="car_list_div">
                {loading ? (
                   <div className="loading_div_carList">
                        <div className="spiner_div"></div>
                        <h1>Loading...</h1>
                    </div>
                ) : (
                  car?.map((item) => (
                     <div className="car_model_cart" key={item._id}>
                        <div className="car_image_div">
                            <img src={item.images[0]} alt={item.carModel}/>
                        </div>

                        <div className="car_info">
                            <p><strong>Model:</strong> {item.carModel} - {item.year}</p>
                            <p><strong>Fuel:</strong> {(item.fuel as any)?.name || "N/A"}</p>
                            <p><strong>Category:</strong> {(item.category as any)?.name || "N/A"}</p>
                            <p><strong>Package:</strong> {(item.carPackage as any)?.name}</p>
                            <p><strong>Price:</strong> ${item.price}</p>
                            <p><strong>Stock:</strong> {item.stock}</p>
                        </div>

                        <div className="carLis_btns">
                            <button type="button" onClick={() => navigate(`/admin/carEdit/${item._id}`)}>Edit</button>
                            <button type="button" onClick={(e) => handleDeleteCarModel(e, item._id)}>Delete</button>
                        </div>
                     </div>
                  ))
                )}
            </div>
        </div>
        </>
    )
}

export default CarList;