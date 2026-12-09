
import "../css.files/pagesCss/hero.css"
import { useEffect } from "react";
import { useHeroStore } from "../store/hero.store";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

const Hero = () => {

    const { heroImages, getHeroImages, clearErrors } = useHeroStore();


    useEffect(() => {
       clearErrors();
       getHeroImages();  
    }, []);

    return (
        <>
        <section className="hero_section">
                <div className="hero">
                    
                    <div className="image_hero_slider">
                        {heroImages.length > 0 ? (
                            <Swiper modules={[Autoplay, Pagination]} spaceBetween={0} slidesPerView={2}
                            centeredSlides={false} loop={true} autoplay={{ delay: 5000, disableOnInteraction: false }}
                            pagination={{ clickable: true }} className="myHeroSwiper">
                            {heroImages.map((img, index) => (
                                <SwiperSlide key={img._id || index}>
                                    <div className="swiper_img_wrapper">
                                        <img 
                                            src={img.imageUrl}
                                            alt={`Mazda Hero Slide ${index + 1}`}
                                            className="slider_image"
                                        />
                                    </div>
                                </SwiperSlide>
                                ))}
                            </Swiper>
                        ) : (
                            <div className="slider_placeholder">Loading showcase...</div>
                        )}
                    </div>
    
                </div>
            </section>
        </>
    )
}


export default Hero;