import "../css.files/profileCss/myProfile.css";
import { useUserStore } from "../store/user.store";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const MyProfile = () => {

    const { loading, clearErrors, user } = useUserStore();
    const navigate = useNavigate();
        
    useEffect(() => {
        clearErrors();
    }, []);

    return (
        <>
        {loading ? (
            <div className="loading_div">
                <div className="loading_spiner"></div>
                <h1>Loading...</h1>
            </div>
        ) : (
           <div className="profile_container">
            <div className="profile_content">
                  <h1>My Account</h1>
                  <p>Welcome back!</p>

                 <div className="profile_info">
                    <h3>Personal Information</h3>
                    <p>Nmae <span>{user?.firstName} {user?.lastName}</span></p>
                    <p>Email <span>{user?.email}</span></p>    
                </div> 

                 <div className="order_profile" onClick={() => navigate("/orderList")}>
                    <h3>My Orders</h3>
                    <p>Current and previous orders, statuses and details.</p>
                 </div>

                 <div className="address_profile">
                    <h3>My Addresses</h3>
                    <p>Delivery and contact addresses.</p>
                 </div>

                 <div className="profile_settings" onClick={() => navigate("/profileSettings")}>
                    <h3>Security</h3>
                    <p>Changing your password and security settings.</p>
                 </div>
            </div>
           </div>
        )}    
        </>
    )
}

export default MyProfile;