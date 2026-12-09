import "../css.files/pagesCss/carDetails.css";
import { useCarSore } from "../store/car.store";
import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { ShoppingCart, X, Lock } from "lucide-react";
import { useCartStore } from "../store/cart.store";
import { useUserStore } from "../store/user.store";

const CarDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const { loading, clearErrors, car: carList, carModelsList } = useCarSore();
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const { addToCart } = useCartStore();
    const { isLoggedIn } = useUserStore();
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [successMessage, setSuccessMessage] = useState(false);
    
    const car = Array.isArray(carList) ? carList.find((c) => c._id === id) : undefined;

    useEffect(() => {
        clearErrors();
        if (!carList || carList.length === 0) {
            carModelsList({}as any);
        }
    }, [carList]);

    useEffect(() => {
        if (!successMessage) return;

        const time = setTimeout(() => {
            setSuccessMessage(false);
        }, 2700);
        return () => clearTimeout(time);
    }, [successMessage]);


    const carImages = car?.images && Array.isArray(car.images) ? car.images : [];

    const showPreviousImage = () => {
        setSelectedImageIndex((currentImage) => currentImage === 0 ? carImages.length - 1 : currentImage - 1);
    }

    const showNextImage = () => {
        setSelectedImageIndex((currentImage) => currentImage === carImages.length - 1 ? 0 : currentImage + 1);
    }

    const handleAddToCart = async (e: React.MouseEvent<HTMLButtonElement>, carId: string, quantity: number) => {
          e.preventDefault();

          if (!isLoggedIn) {
            setShowAuthModal(true);
            return;
          }

          const success = await addToCart(carId, quantity);
          if (success) {
            clearErrors();
            setSuccessMessage(true);
            console.log("Car is added to cart.");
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
          <div className="car_details_page">
            <div className="car_images_slider_container">
                <div className="slider_header">
                    <h3>{car?.carModel}</h3>
                </div>

                <div className="slider">
                    {carImages.length > 0 ? (
                            <img src={carImages[selectedImageIndex]} alt={car?.carModel} />
                        ) : (
                            <div className="no_image_placeholder">No images available</div>
                        )}

                    {carImages.length > 0 && (
                        <>
                        <button type="button" className="image_arrow image_left"
                        onClick={showPreviousImage} aria-label="Previous image">‹</button>
                         
                        <button type="button" className="image_arrow image_rigth"
                        onClick={showNextImage} aria-label="Next image">›</button>
                        </>
                    )}

                    <span className="image_counter">
                       {selectedImageIndex + 1} / {carImages.length}
                     </span>
                </div>

                <div className="car_image_thumbnails">
                       {carImages.map((url, index) => (
                        <div key={index} 
                        className={`car_image_thumbnail ${selectedImageIndex === index ? "active" : ""}`}>
                            <button type="button" className="car_thumbnail_select"
                            onClick={() => setSelectedImageIndex(index)} aria-label={`Show image ${index + 1}`}>
                                <img src={url} alt={`Thumbnail ${index + 1}`}/>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="car_details_info">
                <h3>Vehicle details</h3>
                <div className="details">
                    <p>Model <span>{car?.carModel}</span></p>
                    <p>Year of Manufacture <span>{car?.year}</span></p>
                    <p>Engine <span>{car?.engine}</span></p>
                    <p>Horsepower <span>{car?.horsepower} HP</span></p>
                    <p>Drive Type <span>{(car?.driveType as any)?.name || car?.driveType}</span></p>
                    <p>Fuel <span>{(car?.fuel as any)?.name}</span></p>
                    <p>Price <span>${car?.price}</span></p>
                    <p>Category <span>{(car?.category as any)?.name}</span></p>
                    <p>Color <span>{(car?.color as any)?.name}</span></p>
                    <p>Wheels <span>{(car?.wheels as any)?.name} {(car?.wheels as any)?.size ? `(${(car?.wheels as any).size}")` : ''}</span></p>
                    <p>Available vehicles <span>{car?.stock}</span></p>
                    <p>Interior <span>{(car?.interior as any)?.name}</span></p>
                </div>

                <div className="car_package_list">
                   {car?.carPackage ? (
                      (Array.isArray(car.carPackage) ? car.carPackage : [car.carPackage]).map((pkg: any) => (
                         <div className="car_package_box" key={pkg._id || pkg}>
                            <h4>Package {pkg.name || "Package details"}</h4>
                            <ul className="equipment_sublist">
                                    {pkg.equipment?.map((eq: any) => (
                                        <li key={eq._id || eq}>
                                            {typeof eq === 'object' ? eq.name : eq}
                                        </li>
                                    ))}
                                </ul>
                         </div>
                      ))
                   ) : (
                    <p>No package selected.</p>
                   )}
                </div>

                <div className="car_details_description">
                    <p className="p_description">Description</p>
                    <p>{car?.description}</p>
                </div>
            </div>

            <div className="buy_car_section">
                  <h2>Buy Car</h2>
                  {car && (
                        <button type="button"onClick={(e) => handleAddToCart(e, car._id, 1)} aria-disabled={!isLoggedIn}
                        className={!isLoggedIn ? "add_to_cart_btn disabled_guest" : "add_to_cart_btn"}>
                            Add to <ShoppingCart size={25} strokeWidth={1.8} />
                        </button>
                    )}
            </div>
            {successMessage && (
                <div className="success_message_box">
                    <p className="success_msg_p">The car has been added to the cart.</p>
                </div>
            )}

            {showAuthModal && (
                <div className="cart_auth_modal_backdrop" onClick={() => setShowAuthModal(false)}>
                    <div className="cart_auth_modal" onClick={(e) => e.stopPropagation()}>
                        <button type="button"className="cart_auth_modal_close" onClick={() => setShowAuthModal(false)}
                            aria-label="Close modal">
                            <X size={18} />
                        </button>

                        <div className="cart_auth_modal_icon">
                            <Lock size={24} />
                        </div>

                        <h3>Login Required</h3>
                        <p> You need to be logged in to add vehicles to your cart.
                             Sign in to your account or create a new one to continue.</p>

                        <div className="cart_auth_modal_actions">
                            <button type="button" className="auth_modal_login_btn"
                                onClick={() => navigate("/login")}>Log In</button>

                            <button type="button" className="auth_modal_register_btn"
                                onClick={() => navigate("/register")}>Register</button>
                        </div>
                    </div>
                </div>
            )}
          </div>
        )}    
        </>
    )
}

export default CarDetails;