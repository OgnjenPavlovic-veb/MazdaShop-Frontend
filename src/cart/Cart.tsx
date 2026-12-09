import "../css.files/cartCss/cart.css";
import { useUserStore } from "../store/user.store";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "../store/cart.store";
import React, { useEffect } from "react";


const Cart = () => {
    const { user } = useUserStore(); 
    const navigate = useNavigate();
    const { loading, getMyCart, clearCart, clearErrors, cart, removeFromCart, updateCart } = useCartStore();
    const myCart = cart?.items ?? [];

    const totalPrice = myCart.reduce((total, item) => {
        return total + item.car.price * item.quantity
    }, 0);

    useEffect(() => {
        clearErrors();
        getMyCart();
    }, []);

    const handleClearCart = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await clearCart();
        if (success) {
            clearErrors();
            console.log("Cart is clear.");
        }
    }

    const handleRemoveFromCart = async (e: React.FormEvent, carId: string) => {
        e.preventDefault();

        const success = await removeFromCart(carId);
        if (success) {
            clearErrors();
            console.log("Item is remuved.");
        }
    }

    const handleUpdateCart = async (e: React.FormEvent, carId: string, quantity: number) => {
        e.preventDefault();
        
        const success = await updateCart(carId, quantity);
        if (success) {
            clearErrors();
            console.log("Cart quantity updated.");
        }
    }

    return (
        <>
        {loading && !cart ? (
         <div className="loading_div_carList">
           <div className="spiner_div"></div>
             <h1>Loading...</h1>
          </div>
        ) : ( 
        <div className="cart_container">
            <div className="cart_content">
                <div className="cart_header">
                    <h2>My Cart</h2>
                    <button type="button" onClick={handleClearCart}>Clear cart</button>

                    <div className="user_cart">
                        <p>Name: <span>{user?.firstName} {user?.lastName}</span></p>
                        <p>Email: <span>{user?.email}</span></p>
                    </div>
                    <div className="cart_total">
                        <h3>Total price: ${totalPrice.toLocaleString("en-US")}</h3>
                    </div>
                    <button type="button" onClick={() => navigate('/checkout')}>Buy</button>
                </div>
                 

                <div className="cart_items_list">
                    {myCart.map((item) => (
                        <div className="cart_item_box" key={item.car._id}>
                            <div className="image_box">
                                <img src={item.car.images[0]} alt={item.car.carModel} className="cart_item_image"/>
                            </div>
                            
                            <div className="cart_item_info">
                                <p>Model <span>{item.car.carModel}</span></p>
                                <p>Price <span>${item.car.price}</span></p>
                                <p>Stock <span>{item.car.stock}</span></p>
                            </div>

                            <div className="quantity_controller_box">
                                <button type="button" onClick={(e) => handleUpdateCart(e, item.car._id, item.quantity + 1)}
                                    disabled={item.quantity >= item.car.stock}>+</button>
                                <p>{item.quantity}</p>
                                <button type="button" onClick={(e) => handleUpdateCart(e, item.car._id, item.quantity - 1)}
                                   >-</button>
                            </div>
                             <p>Total: <span>{item.car.price * item.quantity}</span></p>
                            <button type="button" onClick={(e) => handleRemoveFromCart(e, item.car._id)}>✖</button>           
                        </div>
                     ))}
                </div>
            </div>
        </div>
        )}
        </>
    )
}

export default Cart;