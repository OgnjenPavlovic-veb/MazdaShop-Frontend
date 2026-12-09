import "../css.files/createCarModel.css";
import Select from "react-select";
import { useCarSore } from "../store/car.store";
import React, { useEffect, useState } from "react";
import { useWheelsStore } from "../store/wheels.store";
import { usePackageStore } from "../store/package.store";
import { useColorSore } from "../store/color.store";
import { useInteriorStore } from "../store/interior.store";
import { useCategoryStore } from "../store/category.store";
import { useFuelStore } from "../store/fuel.store";
import { useDriveTypeStore } from "../store/driveType.store";

const CreateCarModel = () => {
    
    const { loading, error, createCarModel, clearErrors } = useCarSore();

    const { colors, colorList } = useColorSore();
    const { interiors, interiorList } = useInteriorStore();
    const { packages, packageList } = usePackageStore();
    const { carWheels, wheelsList } = useWheelsStore();
    const { categories, categoryList} = useCategoryStore();
    const { fuelList, fuel } = useFuelStore();
    const { driveTypeList, driveType } = useDriveTypeStore();

    const MAX_IMAGES = 25;
    const MAX_FILE_SIZE = 10 * 1024 * 1024;

    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [imageError, setImageError] = useState("");
    const [imagePreviews, setImagePreviews] = useState< { file: File, url: string }[] >([]);

    useEffect(() => {
        clearErrors();

        colorList({ search: "" });
        interiorList({ search: "" });
        packageList({ search: "" });
        wheelsList({ search: "" });
        categoryList({ search: "" });
        fuelList({ search: "" });
        driveTypeList({ search: "" });
    }, []);

    const [carModel, setCarModel] = useState("");
    const [description, setDescription] = useState("");
    const [carPackage, setCarPackage] = useState("");
    const [price, setPrice] = useState("");
    const [interior, setInterior] = useState("");
    const [color, setColor] = useState("");
    const [wheels, setCarWheels] = useState("");
    const [stock, setStock] = useState("");
    const [category, setCategory] = useState("");
    const [year, setYear] = useState("");
    const [horsepower, setHorsepower] = useState("");
    const [engine, setEngine] = useState("");
    const [carFuel, setCarFuel] = useState("");
    const [carDriveType, setCarDriveType] = useState("");
    const [images, setImages] = useState<File[]>([]);

    useEffect(() => {
        const previews = images.map((file) => ({
            file,
            url: URL.createObjectURL(file)
        }));

        setImagePreviews(previews);

        return () => {
          previews.forEach((previews) => {
             URL.revokeObjectURL(previews.url)
          })
        }
    }, [images]);
    


    const packageOptions = packages.map((item) => ({
          value: item._id,
          label: `${item.name} - $${item.price}`
    }));

    const interiorOptions = interiors.map((item) => ({
          value: item._id,
          label: `${item.name} - $${item.price}`
    }));

    const colorOptions = colors.map((item) => ({
          value: item._id,
          label: `${item.name} - $${item.price}`
    }));

    const wheelsOptions = carWheels.map((item) => ({
          value: item._id,
          label: `${item.name} - $${item.price}`
    }));

    const categoryOptions = categories.map((item) => ({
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

    const handleImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        setImageError("");
        const validFiles: File[] = [];

        for(const file of files) {
            if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {;
             setImageError("JPG, PNG and WEBP formats are allowed.");
             continue
            }

            if (file.size > MAX_FILE_SIZE) {
              setImageError("Each image must be less than 10 MB.");
              continue
            }
            validFiles.push(file)
        }

        const remainingSlots = MAX_IMAGES - images.length;
        const filesToAdd = validFiles.slice(0, remainingSlots);

        if (validFiles.length > remainingSlots) {
            setImageError(`You can add up to ${MAX_IMAGES} images.`)
        }
       
        setImages((currentImage) => [ ...currentImage, ...filesToAdd]);
        e.target.value = "";
    }

    const removeImage = (indexToRmove: number) => {
        setImages((currentImage) => 
          currentImage.filter((_, index) => index !== indexToRmove)
        );

        setSelectedImageIndex((currentIndex) => {
            if (currentIndex < indexToRmove) {
                 return currentIndex - 1
            }

            if (currentIndex === indexToRmove) {
                return Math.max(0, currentIndex - 1)
            }

            return currentIndex
        })
        setImageError("");
    }

    const showPreviousImage = () => {
        setSelectedImageIndex((currentImage) => currentImage === 0 ? imagePreviews.length - 1 : currentImage - 1);
    }

    const showNextImage = () => {
        setSelectedImageIndex((currentImage) => currentImage === imagePreviews.length - 1 ? 0 : currentImage + 1);
    }


    const handleCreateCarModel = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await createCarModel({
            carModel, description, carPackage, price: Number(price), 
            interior, fuel: carFuel, driveType: carDriveType, year: Number(year), horsepower,
            color, wheels, stock: Number(stock), category, images, engine
          });

        if (success) {
            setCarModel("");
            setDescription("");
            setCarPackage("");
            setPrice("");
            setInterior("");
            setColor("");
            setCarWheels("");
            setStock("");
            setCategory("");
            setImages([]);
            setImageError("");
            setYear("");
            setEngine("");
            setHorsepower("")
            setSelectedImageIndex(0);
            clearErrors();
            console.log("Car created")
        }
    }

    return (
        <>
        {loading ? (
            <div className="loading_div">
                <div className="loading_spiner"></div>
                <h1>Loading...</h1>
            </div>
        ) : (
        <div className="createCarModel_container">
            <div className="createCarModel_header">
                <h2>Create car model form</h2>
                {error && ( <p className="error_createCareForm_msg">{error}</p>)}
            </div>
            
            <form className="createCarModel_form" onSubmit={handleCreateCarModel}>
                <div className="car_form_div_1">
                    <label>Car model name
                       <input type="text" placeholder="Madza ___" value={carModel}
                       onChange={(e) => setCarModel(e.target.value)}/>
                    </label>

                    <label>Price
                       <input type="number" placeholder="$25000" value={price} 
                       onChange={(e) => setPrice(e.target.value)}/>
                    </label>

                    <label>Stock
                       <input type="number" placeholder="125" value={stock}
                       onChange={(e) => setStock(e.target.value)}/>
                    </label>

                    <label>Year
                        <input type="number" placeholder="2026" value={year} 
                        onChange={(e) => setYear(e.target.value)}/>
                    </label>

                    <label>Engine
                        <input type="text" placeholder="1.9 TDI" value={engine}
                        onChange={(e) => setEngine(e.target.value)}/>
                    </label>

                    <label>Horsepower
                        <input type="text" placeholder="120 HP" value={horsepower}
                        onChange={(e) => setHorsepower(e.target.value)}/>
                    </label>
                </div>

                <div className="description_div">
                    <label>Description
                       <textarea rows={4} placeholder="The best car in the world" value={description}
                       onChange={(e) => setDescription(e.target.value)}/>
                    </label>
                </div>

                <div className="car_form_div_2">
                     <div className="select_div">
                    <label>Fuel</label>
                    <Select options={fuelOptions}
                    onChange={(fuelOptions) => setCarFuel(fuelOptions ? fuelOptions.value : "")}
                    isClearable placeholder="Select fuel..."/>
                   </div>

                   <div className="select_div">
                    <label>Drive Type</label>
                    <Select options={driveTypeOptions}
                    onChange={(driveTypeOptions) => setCarDriveType(driveTypeOptions ? driveTypeOptions.value : "")}
                    isClearable placeholder="Select fuel..."/>
                   </div>

                    <div className="select_div">
                    <label>Equipment package</label>
                      <Select options={packageOptions} 
                       onChange={(packageOptions) => setCarPackage(packageOptions ? packageOptions.value : "")}
                       isClearable placeholder="Select package..."/>   
                   </div>

                  <div className="select_div">
                    <label>Interior</label>
                    <Select options={interiorOptions}
                    onChange={(interiorOptions) => setInterior(interiorOptions ? interiorOptions.value : "")}
                    isClearable placeholder="Select interior..."/>
                    </div>

                  <div className="select_div">
                    <label>Car color</label>
                    <Select options={colorOptions}
                    onChange={(colorOptions) => setColor(colorOptions ? colorOptions.value : "")}
                    isClearable placeholder="Select color..."/>
                    </div>
                   
                   <div className="select_div">
                    <label>Wheels</label>
                    <Select options={wheelsOptions}
                    onChange={(wheelsOptions) => setCarWheels(wheelsOptions ? wheelsOptions.value : "")}
                    isClearable placeholder="Select wheels..."/>
                    </div>
                    
                    <div className="select_div">
                    <label>Car category</label>
                    <Select options={categoryOptions}
                    onChange={(categoryOptions) => setCategory(categoryOptions ? categoryOptions.value : "")}
                    isClearable placeholder="Select category..."/>
                    </div>
                </div>

                 <div className="car_form_div_3">
                   <div className="car_images_div">
                      <div className="gallery_header">
                        <div>
                           <h3>Vehicle gallery</h3>
                           <p>Add photos of your vehicle</p>
                        </div>
                        <span>{images.length} / {MAX_IMAGES}</span>
                      </div>

                    <label className="image_upload_area">
                       <input type="file" accept="image/jpeg,image/png,image/webp"
                       multiple onChange={handleImagesChange} hidden/>

                       <span className="upload_icon">+</span>
                       <strong>Choose vehicle photos</strong>   
                     </label> 

                     {imageError && (
                        <p className="image_error">{imageError}</p>
                     )} 

                     {imagePreviews.length > 0 && (
                        <div className="image_gallery">
                            <div className="main_image_preview">
                                <img 
                                src={imagePreviews[selectedImageIndex]?.url}
                                alt={`Vehicle preview ${selectedImageIndex + 1}`}
                                />

                                {imagePreviews.length > 1 && (
                                    <>
                                    <button type="button"
                                    className="gallery_arrow gallery_arrow_left"
                                    onClick={showPreviousImage}
                                    aria-label="Previous image"
                                    >‹</button>

                                    <button type="button"
                                    className="gallery_arrow gallery_arrow_right"
                                    onClick={showNextImage}
                                    aria-label="Next image"
                                    >›</button>
                                    </>
                                )}

                                <span className="image_counter">
                                    {selectedImageIndex + 1} / {imagePreviews.length}
                                </span>
                            </div>

                            <div className="image_thumbnails">
                                {imagePreviews.map((preview, index) => (
                                    <div key={`${preview.file.name}-${index}`}
                                    className={`image_thumbnail 
                                        ${selectedImageIndex === index ? "active" : ""}`}>

                                            <button type="button" className="thumbnail_select"
                                            onClick={() => setSelectedImageIndex(index)}
                                            aria-label={`Show image ${index + 1}`}>
                                                <img 
                                                src={preview.url}
                                                alt={`Thumbnail ${index + 1}`}
                                                />
                                            </button>

                                            <button type="button" className="remove_image_button"
                                            onClick={() => removeImage(index)}
                                            aria-label={`Remove image ${index + 1}`}>×</button>
                                        </div>
                                ))}
                            </div>
                        </div>
                     )}

                   </div>
                 </div>
                 <button type="submit" className="createCar_btn">Create Car</button>
            </form>
        </div>
        )}
        </>
    )
}

export default CreateCarModel;