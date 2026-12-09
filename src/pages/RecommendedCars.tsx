import "../css.files/pagesCss/recommendedCars.css";
import { useCarSore } from "../store/car.store";
import { useNavigate } from "react-router-dom";

const RecommendedCars = ({ cars }: { cars: any[] }) => {
    
    const { loading } = useCarSore();
    const navigate = useNavigate();
    

    return (
        <>
          {loading ? (
          <div className="loading_div_carList">
            <div className="spiner_div"></div>
              <h1>Loading...</h1>
            </div>
        ) : (
            cars.map((item) => (
                <div className="car_modelRecommended_list_box" key={item._id} onClick={() => navigate(`/carDetails/${item._id}`)}>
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
            ))
        )}
        </>
    )
}

export default RecommendedCars;