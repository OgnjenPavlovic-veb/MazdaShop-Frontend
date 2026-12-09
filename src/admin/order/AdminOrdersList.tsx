import "../../css.files/orderCss/adminOrderList.css";
import { useState, useEffect } from "react";
import { useOrderStore, type OrderStatus } from "../../store/order.store";
import { useNavigate } from "react-router-dom";
import { useShopStore } from "../../store/dealership.store";

import Select from "react-select";

const AdminOrderList = () => {

    const navigate = useNavigate();
    const { loading, getAllOrders, orders, clearErrors, getAdminOrderDetails } = useOrderStore();
    const { shops, shopList } = useShopStore();
    const [search, setSearch] = useState("");
    const [selectedShop, setSelectedShop] = useState<string[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<OrderStatus[]>([]);

    useEffect(() => {
        clearErrors();
        shopList({ search });
    }, [clearErrors, shopList])

    useEffect(() => {
    const time = setTimeout(() => {
        getAllOrders({
                search,
                dealership: selectedShop,
                status: selectedStatus
            });
        }, 400);

        return () => clearTimeout(time);
    }, [search, selectedShop, selectedStatus]);

    const shopOptions = shops.map((item) => ({
        value: item._id,
        label: `${item.name} - ${item.city} - ${item.address}`
    }));

    const statusOptions = [
        { value: "Pending", label: "Pending" },
        { value: "Confirmed", label: "Confirmed" },
        { value: "Processing", label: "Processing" },
        { value: "ReadyForPickup", label: "Ready For Pickup" },
        { value: "Completed", label: "Completed" },
        { value: "Cancelled", label: "Cancelled" },
        { value: "Rejected", label: "Rejected" }
    ] satisfies { value: OrderStatus; label: string }[];

    return (
        <>
          <div className="admin_order_list_container">
            <div className="admin_order_list_page">
                <div className="admin_order_list_header">
                    <h2>All Orders</h2>
                    <div className="admin_order_filter_search_box">
                        <input type="text" placeholder="Search..." value={search}
                        onChange={(e) => setSearch(e.target.value)}/>
                        <div className="admin_order_filters">
                           <p>Filters:</p>
                           <div className="admin_order_filter">
                              <label>Dealership</label>
                                 <Select placeholder="Select..." options={shopOptions} isMulti
                                 onChange={(shop) => setSelectedShop(shop ? shop.map((item) => item.value) : [])}
                                 isClearable classNamePrefix="admin-select"/>
                           </div>
                           <div className="admin_order_filter">
                              <label>Status</label>
                                 <Select isMulti options={statusOptions} classNamePrefix="admin-select"
                                 onChange={(status) => setSelectedStatus(status.map((item) => item.value))}
                                 isClearable placeholder="Search..."/>
                           </div>
                        </div>
                    </div>
                </div>

                <div className="amin_order_list">
                   {loading ? (
                        <div className="loading_div">
                            <div className="loading_spiner"></div>
                            <h1>Loading...</h1>
                        </div>
                    ) : (
                     orders.map((item) => (
                        <div className="admin_order_box" key={item._id} onClick={() => {navigate(`/admin/adminOrderDetails/${item._id}`); getAdminOrderDetails(item._id)}}>
                          <div className="customer_order_information_admin">
                            <p>Customer name: <span>{item.customer.firstName} {item.customer.lastName}</span></p>
                          </div>
                          <div className="admin_order_information">
                            <p>Status: <span>{item.status}</span></p>
                            <p>Order Number: <span>{item.orderNumber}</span></p>
                          </div>
                          <p>Number of ordered vehicles: <span>{item.items.length}</span></p>
                          <p>Total Price: <span>{item.totalPrice}</span></p>
                        </div>
                     ))      
                   )} 
                </div>
            </div>
          </div> 
        </>
    )
}

export default AdminOrderList;