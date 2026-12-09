import "../css.files/admin.css";
import { Route, Routes, NavLink, useNavigate, Navigate } from "react-router-dom";
import CreateCarModel from "./CreateCarModel";
import CarList from "./CarList";
import CarEdit from "./CarEdit";
import CarSettings from "./CarSettings";
import SalonSettings from "./SalonSettings";
import DealershipSettings from "./dealership/DealershipSettings";
import AdminOrderList from "./order/AdminOrdersList";
import AdminOrderDetails from "./order/AdminOrderDetails";

const Admin = () => {

    const navigate = useNavigate();

    return (
       <>
       <div className="admin_container">
           <div className="admin_header">
            <h1>Admin Settings</h1>
            <div className="admin_header_btns">
                <NavLink to="/admin/carList" 
                className={({ isActive }) => (isActive ? "admin_btn active" : "admin_btn")}>Car List</NavLink>

                <NavLink  to="/admin/createCar" 
                className={({ isActive }) => (isActive ? "admin_btn active" : "admin_btn")}>Create Car</NavLink>

                <NavLink to="/admin/carSettings"
                className={({ isActive }) => (isActive ? "admin_btn active" : "admin_btn")}>Car Settings</NavLink>

                <NavLink to="/admin/salonSettings"
                className={({ isActive }) => (isActive ? "admin_btn active" : "admin_btn")}>Salon Settings</NavLink>

                <NavLink to="/admin/dealershipSettings"
                className={({ isActive }) => (isActive ? "admin_btn active" : "admin_btn")}>Dealership Settings</NavLink>

                <NavLink to="/admin/orderSettings"
                className={({ isActive }) => (isActive ? "admin_btn active" : "admin_btn")}>Order Settings</NavLink>
            </div>
           </div>
           
           <div className="admin_content">
            <Routes>
              <Route index element={<Navigate to="carList" replace />} />
              <Route path="createCar" element={ <CreateCarModel />}/>
              <Route path="carList" element={ <CarList /> }/>
              <Route path="carEdit/:id" element={ <CarEdit onClose={() => navigate('/admin/carList')} /> }/>
              <Route path="carSettings/*" element={ <CarSettings /> }/> 
              <Route path="salonSettings/*" element={ <SalonSettings /> }/> 
              <Route path="dealershipSettings/*" element={ <DealershipSettings /> }/>
              <Route path="orderSettings/*" element={ <AdminOrderList /> } />
              <Route path="adminOrderDetails/:id" element={ <AdminOrderDetails /> }/>
            </Routes>
           </div>
       </div>
       </>
    )
}


export default Admin;