import "../css.files/orderCss/checkout.css";
import { useCartStore } from "../store/cart.store";
import { useOrderStore } from "../store/order.store";
import { useShopStore } from "../store/dealership.store";
import { useUserStore } from "../store/user.store";
import { useState, useEffect } from "react";
import Select from "react-select";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


const Checkout = () => {
  
    const navigate = useNavigate();
    const { createOrder, loading, error, clearErrors } = useOrderStore();
    const { getMyCart, cart } = useCartStore();
    const { user } = useUserStore();
    const { shopList, shops } = useShopStore();

    useEffect(() => {
        clearErrors();
        shopList({ search: "" });
    }, [clearErrors, shopList]);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const [dealership, setDealership] = useState("");
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [customerNote, setCustomerNote] = useState("");
    const [pickupDate, setPickupDate] = useState("");
 
    
    useEffect(() => {
        if (!user) return;
        setFirstName(user.firstName);
        setLastName(user.lastName);
        setEmail(user.email);
    }, [user]);

    const dealershipOptions = shops.map((item) => ({
        value: item._id,
        label: `${item.name} - ${item.city} - ${item.address}`
    }));

    const totalPrice = cart?.items.reduce(
        (total, item) => total + item.car.price * item.quantity, 0
    ) ?? 0;

   const today = new Date();

    const minPickupDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-"); 

   const handleCreateOrder = async (e: React.FormEvent) => {
      e.preventDefault();

       if (!cart || cart.items.length === 0) {
            return;
        }

        if (!dealership) {
            return;
        }

      const success = await createOrder({
        customer: { firstName, lastName, email, phone }, dealership, pickupDate, customerNote, termsAccepted
      });

      if (success) {
        clearErrors();
        await getMyCart();
        console.log("Order created.");
        navigate("/order");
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
          <div className="checkout_container">
            <div className="checkout_page">
                <h1>Create your order.</h1>
                <div className="order_header">
                    <button onClick={() => navigate("/cart")} className="back_order_btn">
                        <ArrowLeft size={18} />
                    </button>
                    <p>Fill in your information carefully and see the information about the vehicle and the place where you want to pick it up.</p>
                    <p>Total Price: <span>€{totalPrice.toFixed(2)}</span></p>
                </div>
                <div className="order_page">
                    <div className="my_order_preview">
                         {cart?.items.map((item) => (
                            <div className="order_item_box" key={item.car._id}>
                                <div className="order_image_box">
                                    <img src={item.car.images[0]} alt={item.car.carModel} className="order_item_image"/>
                                </div>
                                <div className="order_item_info">
                                    <p>Model: <span>{item.car.carModel}</span></p>
                                    <p>Price: <span>{item.car.price.toFixed(2)}</span></p>
                                    <p>Quantity: <span>{item.quantity}</span></p>
                                </div>
                                <p>Subtotal: <span>€{(item.car.price * item.quantity).toFixed(2)}</span></p>
                            </div>
                         ))}  
                    </div>
                    {error && (<p className="error_order_form_msg">{error}</p>)}
                    <form onSubmit={handleCreateOrder} className="create_order_form">
                        <div className="customer_info">
                            <div className="customer_name">
                                <label className="create_order_label_name">FirstName
                                    <input type="text" placeholder="FirstName" value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}/>
                                </label>
                                <label className="create_order_label_name">LastName
                                    <input type="text" placeholder="LastName" value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}/>
                                </label>
                            </div>
                            <label className="create_order_label">Email
                                <input type="text" placeholder="user123@gmail.com" value={email}
                                onChange={(e) => setEmail(e.target.value)}/>
                            </label>
                            <label className="create_order_label">Phone Number
                                <input type="text" placeholder=" +381 60 342 2*****" value={phone}
                                onChange={(e) => setPhone(e.target.value)}/>
                            </label>
                        </div>

                        <div className="shop_select">
                            <label>Choose Dealership</label>
                            <Select classNamePrefix="dealership_select" options={dealershipOptions} isClearable
                                onChange={(shop) => setDealership(shop ? shop.value : "")}
                                placeholder="Select Dealership..." />
                        </div>

                        <div className="customerNote">
                            <label>Note
                                <textarea placeholder="Note" value={customerNote} className="order_note"
                                onChange={(e) => setCustomerNote(e.target.value)}/>
                            </label>
                        </div>

                        <div className="picl_up_date">
                            <p>The date you enter is your desired date and not the date when the car will definitely pick you up.</p>
                            <label className="pickUp_label">Choose the date when you would like to collect your car.
                                <input type="date" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)}
                                min={minPickupDate}/>
                            </label>
                        </div>

                        <div className="accept_teams">
                            <div className="teams">
                                <p>I accept the terms of purchase.</p>
                                <input type="checkbox" checked={termsAccepted}
                                    onChange={(e) => setTermsAccepted(e.target.checked)} 
                                    className="hidden_checkbox_input"/>
                            </div>
                        </div>

                        <button type="submit" className="order_btn_form"
                        disabled={loading}>{loading ? "Creating order..." : "Order"}</button>
                    </form>
                </div>
            </div>
          </div>
        )}    
        </>
    )
}

export default Checkout;