import type React from "react";
import "../css.files/carEdit.css";
import Select from "react-select";
import { useCarSore } from "../store/car.store";
import { useState, useEffect } from "react";
import { useWheelsStore } from "../store/wheels.store";
import { usePackageStore } from "../store/package.store";
import { useColorSore } from "../store/color.store";
import { useInteriorStore } from "../store/interior.store";
import { useCategoryStore } from "../store/category.store";
import { useParams } from "react-router-dom";
import { useFuelStore } from "../store/fuel.store";
import { useDriveTypeStore } from "../store/driveType.store";

interface editCarProps {
    onClose: () => void;
}

type OptionsValue = string | { _id: string } | string[] | undefined | null; 

const getId = (value: OptionsValue) => {
    if (!value) return "";

    if (typeof value === "string") return value;

    if (Array.isArray(value)) return value[0] ?? "";

    return value._id;
}

const CarEdit = ({onClose}: editCarProps) => {
    const { id } = useParams();
    const { loading, error, editCarModel, clearErrors, car: carList } = useCarSore();

    const { colors, colorList } = useColorSore();
    const { interiors, interiorList } = useInteriorStore();
    const { packages, packageList } = usePackageStore();
    const { carWheels, wheelsList } = useWheelsStore();
    const { categories, categoryList} = useCategoryStore();
    const { fuelList, fuel } = useFuelStore();
    const { driveTypeList, driveType } = useDriveTypeStore();

    const MAX_IMAGES = 25;
    const MAX_FILE_SIZE = 10 * 1024 * 1024;

    useEffect(() => {
      clearErrors();
      colorList({ search: "" });
      packageList({ search: "" });
      wheelsList({ search: "" });
      categoryList({ search: "" });
      interiorList({ search: "" });
      fuelList({ search: "" });
      driveTypeList({ search: "" });
      
    },[id , clearErrors, colorList, packageList, wheelsList, categoryList, interiorList]);

    const car = Array.isArray(carList) ? carList.find((c) => c._id === id) : undefined;

    const [carModel, setCarModel] = useState("");
    const [description, setDescription] = useState("");
    const [carPackage, setCarPackage] = useState("");
    const [price, setPrice] = useState("");
    const [interior, setInterior] = useState("");
    const [color, setColor] = useState("");
    const [wheels, setCarWheels] = useState("");
    const [stock, setStock] = useState("")
    const [category, setCategory] = useState("");
    const [year, setYear] = useState("");
    const [horsepower, setHorsepower] = useState("");
    const [engine, setEngine] = useState("");
    const [carFuel, setCarFuel] = useState("");
    const [carDriveType, setCarDriveType] = useState("");
    const [images, setImages] = useState<string[]>([]);
    const [newImages, setNewImages] = useState<File[]>([]);

    
    const [editCurrentImageIndex, setEditCurrentImageIndex] = useState(0);
    const [imageError, setImageError] = useState("");
    const [editImagePreviews, setEditImagePreviews] = useState<{file: File; url: string}[]>([]);

    useEffect(() => {
        if (!car) return;

        setCarModel(car.carModel);
        setDescription(car.description);
        setPrice(String(car.price ?? ""));
        setStock(String(car.stock ?? ""));
        setYear(String(car.year ?? ""));
        setHorsepower(car.horsepower);
        setEngine(car.engine);

        setCarPackage(getId(car.carPackage));
        setCarWheels(getId(car.wheels));
        setCategory(getId(car.category));
        setColor(getId(car.color));
        setInterior(getId(car.interior));
        setCarFuel(getId(car.fuel));
        setCarDriveType(getId(car.driveType));
        
        setImages(car.images ?? []);
        setNewImages([]);
        setEditCurrentImageIndex(0);
        setImageError("");
    }, [car]);

    useEffect(() => {
       const preview = newImages.map((file) => ({
        file,
        url: URL.createObjectURL(file)
       }));
       
       setEditImagePreviews(preview);
 
       return () => {
        preview.forEach((preview) => {
            URL.revokeObjectURL(preview.url)
        })
       }
    }, [newImages]);

    const galleryItems = [
        ...images.map((url, index) => ({
            url,
            type: "existing" as const,
            index
        })),
        ...editImagePreviews.map((preview, index) => ({
            url: preview.url,
            type: "new" as const,
            index
        }))
    ];

    useEffect(() => {
        setEditCurrentImageIndex((currentIndex) => 
        Math.min(currentIndex, Math.max(0, galleryItems.length - 1))
        )
    }, [galleryItems.length]);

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

    const handleChangeImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        setImageError("");
        const validFiles: File[] = [];

        for (const file of files) {
            if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
              setImageError("JPG, PNG and WEBP formats are allowed.");
              continue
            }

            if (file.size > MAX_FILE_SIZE) {
                setImageError("Each image must be less than 10 MB.");
                continue
            }
            validFiles.push(file)
        }

        const remainingSlots = MAX_IMAGES - images.length - newImages.length;
        const filesToAdd = validFiles.slice(0, Math.max(0, remainingSlots));
        
        if (validFiles.length > remainingSlots) {
            setImageError(`You can add up to ${MAX_IMAGES} images.`)
        }

        setNewImages((currentImage) => [...currentImage, ...filesToAdd]);
        e.target.value = "";
    }

    const showPreviousImage = () => {
        if (galleryItems.length === 0) return;
        setEditCurrentImageIndex((currentImage) => currentImage === 0 ? galleryItems.length - 1 : currentImage - 1);
    }

    const showNextImage = () => {
        if (galleryItems.length === 0) return;
        setEditCurrentImageIndex((currentImage) => currentImage === galleryItems.length - 1 ? 0 : currentImage + 1);
    }

    const removeImage = (galleryIndex: number) => {
       const imageToRemove = galleryItems[galleryIndex];
       if (!imageToRemove) return;

       if (imageToRemove.type === "existing") {
        setImages((currentImages) => 
        currentImages.filter((_, index) => index !== imageToRemove.index))
       } else {
        setNewImages((currentImages) => 
        currentImages.filter((_, index) => index !== imageToRemove.index))
       }
       setImageError("");
    }

    const handleEditCar = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!car) return;
        
        const success = await editCarModel(car._id, {
            carModel, description, 
            price: Number(price), interior, color, wheels,
            stock: Number(stock), category, images: newImages, 
             existingImages: images, carPackage, year: Number(year), 
             horsepower, engine,  driveType: carDriveType, fuel: carFuel, 
        });

        if (success) {
            clearErrors();
            onClose();
            console.log("Car updated.");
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
        <div className="car_edit_container">
            <h2>Edit Car Form</h2>
            <button type="button" className="edit_back_btn" onClick={onClose}>Back</button>
            {error && ( <p className="error_edit_msg">{error}</p>)}
            <form className="edit_car_form" onSubmit={handleEditCar}>
                <div className="edit_car_info">
                    <label>Car model name
                        <input type="text" value={carModel} 
                        onChange={(e) => setCarModel(e.target.value)}/>
                    </label>

                    <label>Price
                        <input type="number" value={price}
                        onChange={(e) => setPrice(e.target.value)}/>
                    </label>

                    <label>Stock
                        <input type="number" value={stock} 
                        onChange={(e) => setStock(e.target.value)}/>
                    </label>

                    <label>Year
                        <input type="number" value={year} 
                        onChange={(e) => setYear(e.target.value)}/>
                    </label>

                    <label>Engine
                        <input type="text" value={engine}
                        onChange={(e) => setEngine(e.target.value)}/>
                    </label>

                    <label>Horsepower
                        <input type="text" value={horsepower}
                        onChange={(e) => setHorsepower(e.target.value)}/>
                    </label>
                </div>

                <div className="description_car_edit_div">
                    <label>Description
                        <textarea rows={4} value={description} 
                        onChange={(e) => setDescription(e.target.value)}/>
                    </label>
                </div>

                <div className="edit_car_options">

                    <div className="select_div_edit">
                        <label>Fuel</label>
                        <Select options={fuelOptions}
                        value={fuelOptions.find((option) => option.value === carFuel) ?? null}
                        onChange={(fuelOptions) => setCarFuel(fuelOptions ? fuelOptions.value : "")}
                        isClearable/>
                    </div>

                    <div className="select_div_edit">
                        <label>Drive Type</label>
                        <Select options={driveTypeOptions}
                        value={driveTypeOptions.find((option) => option.value === carDriveType) ?? null}
                        onChange={(driveTypeOptions) => setCarDriveType(driveTypeOptions ? driveTypeOptions.value : "")}
                        isClearable/>
                    </div>

                    <div className="select_div_edit">
                        <label>Equipment package</label>
                        <Select options={packageOptions}
                        value={packageOptions.find((option) => option.value === carPackage) ?? null}
                        onChange={(packageOptions) => setCarPackage(packageOptions ? packageOptions.value : "")}
                        isClearable/>
                    </div>

                    <div className="select_div_edit">
                        <label>Interior</label>
                        <Select options={interiorOptions} isClearable
                        value={interiorOptions.find((option) => option.value === interior) ?? null}
                        onChange={(interiorOptions) => setInterior(interiorOptions ? interiorOptions.value : "")}/>
                    </div>

                    <div className="select_div_edit">
                        <label>Car color</label>
                        <Select options={colorOptions} isClearable
                        value={colorOptions.find((option) => option.value === color) ?? null}
                        onChange={(colorOptions) => setColor(colorOptions ? colorOptions.value : "")}/>
                    </div>

                    <div className="select_div_edit">
                        <label>Wheels</label>
                        <Select options={wheelsOptions} isClearable
                        value={wheelsOptions.find((option) => option.value === wheels) ?? null}
                        onChange={(wheelsOptions) => setCarWheels(wheelsOptions ? wheelsOptions.value : "")}/>
                    </div>

                    <div className="select_div_edit">
                        <label>Car category</label>
                        <Select options={categoryOptions} isClearable
                        value={categoryOptions.find((option) => option.value === category) ?? null}
                        onChange={(categoryOptions) => setCategory(categoryOptions ? categoryOptions.value : "")}/>
                    </div>
                </div>

                <div className="car_image_edit_from">
                    <div className="editCar_images_div">
                        <div className="edit_gallery_header">
                         <div>
                           <h3>Vehicle gallery</h3>
                           <p>Add photos of your vehicle</p>
                          </div>
                             <span>{images.length} / {MAX_IMAGES}</span>
                          </div>

                          <label className="edit_image_file">
                            <input type="file" accept="image/jpeg,image/png,image/webp" multiple
                            onChange={handleChangeImage} hidden/>
                            <span className="add_image_icon">+</span>
                            <strong>Choose vehicle photos</strong>
                          </label>

                      {imageError && (
                         <p className="image_error">{imageError}</p>
                      )} 

                      {galleryItems.length > 0 && (
                        <div className="image_edit_gallery">
                            <div className="image_main_edit">
                                <img 
                                src={galleryItems[editCurrentImageIndex].url}
                                alt={`Vehicle preview ${editCurrentImageIndex + 1}`}
                                />

                                {galleryItems.length > 1 && (
                                    <>
                                    <button type="button"
                                    className="gallery_arrow_edit gallery_arrow_left_edit"
                                    onClick={showPreviousImage}
                                    aria-label="Previous image"
                                    >‹</button>

                                    <button type="button"
                                    className="gallery_arrow_edit gallery_arrow_right_edit"
                                    onClick={showNextImage}
                                    aria-label="Next image"
                                    >›</button>
                                    </>
                                )}
                                <span className="image_counter">
                                    {editCurrentImageIndex + 1} / {galleryItems.length}
                                </span>
                            </div>

                            <div className="image_thumbnails">
                                {galleryItems.map((item, index) => (
                                    <div key={`${item.type}-${item.url}`}
                                     className={`image_thumbnail ${editCurrentImageIndex === index ? "active" : ""}`}>

                                        <button className="thumbnail_select" type="button"
                                        onClick={() => setEditCurrentImageIndex(index)}
                                        aria-label={`Show image ${index + 1}`}>
                                            <img 
                                            src={item.url}
                                            alt={`Thumbnail ${index + 1}`}
                                            />
                                        </button>

                                        <button type="button" className="edit_remuve_imgae_btn"
                                        onClick={() => removeImage(index)}
                                        aria-label={`Remove imgae ${index + 1}`}>×</button>
                                     </div>
                                ))}

                            </div>
                        </div>
                      )}

                    </div>
                </div>

                <button type="submit" className="updatecar_btn" disabled={!car}>Update Car</button>
            </form>
        </div>
        )}
        </>
    )
}

export default CarEdit;