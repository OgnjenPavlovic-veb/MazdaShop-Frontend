import "../css.files/pagesCss/carModelList.css";
import { useEffect } from "react";
import { useCarSore } from "../store/car.store";
import { useNavigate } from "react-router-dom";

const CarModelList = ({ cars }: { cars: any[] }) => {

    const { loading, clearErrors } = useCarSore();
    const navigate = useNavigate();

    useEffect(() => {
        clearErrors();
    }, []);

    return (
        <>
        {loading ? (
          <div className="loading_div_carList">
            <div className="spiner_div"></div>
              <h1>Loading...</h1>
            </div>
        ) : (
            <div className="cars_list_grid">
              {cars.map((item) => (
                <div className="car_model_list_box" key={item._id} onClick={() => navigate(`/carDetails/${item._id}`)}>
                    <div className="car_model_image">
                        <img src={item.images[0]} alt={item.carModel}/>
                    </div>

                    <div className="car_model_info">
                        <div className="top_car_info">
                            <p>{item.carModel} - {item.year}</p>
                            <p>${item.price}</p>
                        </div>
                        <div className="botton_car_info">
                            <p><span>Category: </span> {(item.category as any)?.name || "N/A"}</p>
                            <p><span>Available: </span>{item.stock}</p>
                        </div>  
                    </div>
                </div>
            ))}
            </div>
        )}
        </>
    )
}

export default CarModelList;