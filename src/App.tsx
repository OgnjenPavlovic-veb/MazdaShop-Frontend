
import './App.css'
import { Routes, Route, Link, useNavigate, Navigate, useLocation } from 'react-router-dom';
import Register from './sign-in-up/Register';
import Login from './sign-in-up/Login';
import Admin from './admin/Admin';
import { useEffect, useState } from 'react';
import { useUserStore } from './store/user.store';
import { useNotificationStore } from './store/notification.store';
import { Settings, UserRound, ShoppingCart, Bell } from 'lucide-react';
import { SiMazda } from "react-icons/si";

import Home from './pages/Home';
import CarDetails from './pages/CarDetails';
import MyProfile from './profile/MyProfile';
import OrdersList from './profile/OrdersList';
import ProfileSettings from './profile/ProfileSettings';
import Cart from './cart/Cart';
import Checkout from './order/Checkout';
import Order from './order/Order';
import MyOrdersDetails from './profile/MyOrdersDetails';
import Notifications from './notifications/Notifications';
import NotificationsDetails from './notifications/NotificationsDetails';


function App() {
  const bgImageUrl = "/images/image-48d36396-6b9f-457a-ae83-2c3ea2e9fa1d.jpg";
  const navigate = useNavigate();
  const location = useLocation();
  const [isChecking, setIsChecking] = useState(true);

  const { getMyNotifications } = useNotificationStore();
 
  const { isLoggedIn, loguot, token, me, user } = useUserStore();
  const isAdminActive = location.pathname.startsWith('/admin');
  const isProfileActive = location.pathname.startsWith('/profile');
  const isCartActive = location.pathname.startsWith('/cart');
  const isBellActive = location.pathname.startsWith("/notifications");

  const unreadCount = useNotificationStore(
    state => state.notifications.filter(
        notification => !notification.isRead
    ).length
  );

  useEffect(() => {
    if (isLoggedIn && token) {
        getMyNotifications();
    }
  }, [isLoggedIn, token, getMyNotifications]);


  useEffect(() => {
    const verifyUser = async () => {
      if (token) {
       await me()
      }
      setIsChecking(false)
    }
    verifyUser();
  }, [token]);

  const handleAdminToggle = () => {
    if (isAdminActive) {
      navigate("/");
    } else {
      navigate("/admin");
    }
  }

  const handleProfileToggle = () => {
    if (isProfileActive) {
      navigate("/");
    } else {
      navigate("/profile");
    }
  }

  const handleCartToggle = () => {
    if (isCartActive) {
      navigate("/");
    } else {
      navigate("/cart");
    }
  }

  const handleBellToggle = () => {
    if (isBellActive) {
      navigate("/");
    } else {
      navigate("/notifications");
    }
  }

  if (token && isChecking) {
      return (
          <div className="loading_div">
              <div className="spiner_div"></div>
              <h1>Loading...</h1>
          </div>
      );
  }
  

  return (
    <>
    <div className="app_container" style={{ backgroundImage: `url(${bgImageUrl})`}}>
      <nav className='navbar'>
        <div className="baner_div">
          <Link to="/" className="logo_link">
          <SiMazda className="mazda_logo_icon" size={34} />
          <h1 className="logo">Mazda</h1>
          </Link>
      
          <div className="baner_btns_div_sign-in-up">
            {!isLoggedIn ? (
              <>
               <button type='button' className="btn btn_signin"
               onClick={() => navigate("/login")}>Sign in</button>
               <button type='button' className="btn btn_signup"
               onClick={() => navigate("/register")}>Sign up</button>
            </>
            ) : (
              <>
              {user?.role === "admin" && (
                <button type='button' className={`admin_gear_btn ${isAdminActive ? 'active' : ''}`}
                  onClick={handleAdminToggle} title={isAdminActive ? "Close Admin Panel" : "Open Admin Panel"}>
                  <Settings size={30} className="gear_icon" />
                </button>
              )}
                <button type='button' onClick={handleBellToggle}
                className={`admin_gear_btn ${isBellActive ? "active" : ""}`}
                title="Open Bell">
                  <Bell size={30} strokeWidth={1.8}/>
                  {unreadCount > 0 && (
                      <span className="notification_badge">
                          {unreadCount > 99 ? "99+" : unreadCount}
                      </span>
                  )}
                </button>

               <button type="button" onClick={handleCartToggle}
                className={`admin_gear_btn ${isCartActive ? "active" : ""}`}
                title="Open Cart">
                <ShoppingCart size={30} strokeWidth={1.8} />
              </button>

              <button type='button' onClick={handleProfileToggle} 
              className={`admin_gear_btn ${isProfileActive ? 'active' : ''}`}
              title={isProfileActive ? "Close Profile" : "Open Profile"}>
                <UserRound size={30} strokeWidth={1.8} />
              </button>

              <button type='button' className="btn btn_logout"
              onClick={() => {loguot(); navigate("/")}}>Log-out</button>
              </>
            )}
          </div>
        </div>
      </nav>

  
      <main className='main_content'>
        <Routes>
           <Route path="/login" element={<Login onClose={() => navigate('/')} />} />
           <Route path="/register" element={<Register onClose={() => navigate('/')} />} />
           
           <Route path='/admin/*' element={user?.role === "admin" ? <Admin /> : <Navigate to="/" replace />}/>
           
           <Route path='/' element={ <Home /> }/>
           <Route path='/carDetails/:id' element={ <CarDetails /> }/>
           <Route path='/profile' element={ <MyProfile /> }/>
           <Route path='/orderList' element={ <OrdersList /> }/>
           <Route path='/profileSettings' element={ <ProfileSettings /> }/>
           <Route path='/cart' element={ <Cart /> }/>
           <Route path='/checkout' element={ <Checkout /> }/>
           <Route path='/order' element={ <Order /> }/>
           <Route path='/myOrderDetails/:id' element={ <MyOrdersDetails /> }/>
           <Route path='/notifications' element={ <Notifications /> }/>
           <Route path='/notificationsDetails/:id' element={ <NotificationsDetails /> }/>
        </Routes> 
      </main>
      </div>
    </>
  )
}

export default App
