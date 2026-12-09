import "../css.files/pagesCss/home.css";
import { useEffect, useState } from "react";
import Select from "react-select";
import Hero from "./Hero";
import CarModelList from "./CarModelList";
import RecommendedCars from "./RecommendedCars";
import { useWheelsStore } from "../store/wheels.store";
import { usePackageStore } from "../store/package.store";
import { useColorSore } from "../store/color.store";
import { useInteriorStore } from "../store/interior.store";
import { useCategoryStore } from "../store/category.store";
import { useFuelStore } from "../store/fuel.store";
import { useDriveTypeStore } from "../store/driveType.store";
import { useCarSore } from "../store/car.store";

const Home = () => {
   
    const { clearErrors, carModelsList, car } = useCarSore();

    const [search, setSearch] = useState("");

    const { categoryList, categories } = useCategoryStore();
    const { colorList, colors } = useColorSore();
    const { interiorList, interiors } = useInteriorStore();
    const { packageList, packages } = usePackageStore();
    const { wheelsList, carWheels } = useWheelsStore();
    const { fuelList, fuel } = useFuelStore();
    const { driveTypeList, driveType } = useDriveTypeStore();

    const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
    const [selectedColor, setSelectedColor] = useState<string[]>([]);
    const [selectedInterior, setSelectedInterior] = useState<string[]>([]);
    const [selectedPackage, setSelectedPackage] = useState<string[]>([]);
    const [selectedWheels, setSelectedWheels] = useState<string[]>([]);
    const [selectedFuel, setSelectedFuel] = useState<string[]>([]);
    const [selectedDriveType, setSelectedDriveType] = useState<string[]>([]);

    const [recommendedCars, setRecommendedCars] = useState<any[]>([]);


    useEffect(() => {
        clearErrors();
        categoryList({ search });
        colorList({ search });
        interiorList({ search });
        packageList({ search });
        wheelsList({ search });
        fuelList({ search: ""});
        driveTypeList({ search: ""});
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

    useEffect(() => {
        if (car && car.length > 0) {
            const shuffled = [...car].sort(() => 0.5 - Math.random());
            setRecommendedCars(shuffled.slice(0, 3));
        } else {
            setRecommendedCars([]);
        }
    }, [car]);
    
    const regularCars = car.filter(
        (item) => !recommendedCars.some((rec) => rec._id === item._id)
    );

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


    return (
        <>
         <div className="home_page">
            <div className="top_side">
              <Hero />
            </div>

            <div className="left_side">
                <div className="custom_section">
                    <button>Buy custom car</button>
                </div>

                <div className="filters_section">
                    <h2>Filters</h2>

                    <input type="text" placeholder="Search..." value={search} 
                    onChange={(e) => setSearch(e.target.value)}/>

                    <div className="select_filters">
                       
                       <div className="select_filter_input">
                        <label>Category</label>
                        <Select options={categoryOptions} isMulti 
                        onChange={(category) => setSelectedCategory(category ? category.map((item) => item.value) : [])}
                        isClearable placeholder="Select Category..."/>
                       </div>

                       <div className="select_filter_input">
                        <label>Fuel</label>
                        <Select options={fuelOptions} isMulti
                        onChange={(fuel) => setSelectedFuel(fuel ? fuel.map((item) => item.value) : [])}
                        isClearable placeholder="Select Fuel..."/>
                       </div>

                       <div className="select_filter_input">
                        <label>Drive Type</label>
                        <Select options={driveTypeOptions} isMulti
                        onChange={(drive) => setSelectedDriveType(drive ? drive.map((item) => item.value) : [])}
                        isClearable placeholder="Select Drive Type"/>
                       </div>

                       <div className="select_filter_input">
                        <label>Color</label>
                        <Select options={colorOptions} isMulti 
                        onChange={(color) => setSelectedColor(color ? color.map((item) => item.value) : [])}
                        isClearable placeholder="Select Color..."/>
                       </div>

                       <div className="select_filter_input">
                        <label>Package</label>
                        <Select options={packageOptions} isMulti
                        onChange={(pack) => setSelectedPackage(pack ? pack.map((item) => item.value) : [])}
                        isClearable placeholder="Select Package..."/>
                       </div>

                       <div className="select_filter_input">
                        <label>Wheels</label>
                        <Select options={wheelsOptions} isMulti 
                        onChange={(wheels) => setSelectedWheels(wheels ? wheels.map((item) => item.value) : [])}
                        isClearable placeholder="Select Wheels..."/>
                       </div>

                       <div className="select_filter_input">
                        <label>Interior</label>
                        <Select options={interiorOptions} isMulti 
                        onChange={(interior) => setSelectedInterior(interior ? interior.map((item) => item.value) : [])}
                        isClearable placeholder="Select Interior..."/>
                       </div>
                    </div>
                </div>
            </div>
           
           <div className="right_side">
        
            <section className="Recommended_cars">
                <h2>We recommend this for you.</h2>
                <div className="recommend_cars_list">
                     <RecommendedCars cars={recommendedCars}/>
                </div>
            </section>

            <section className="cars_list">
                    <CarModelList cars={regularCars}/>  
            </section>
         </div>
         </div>
        </>
    )
}

export default Home;