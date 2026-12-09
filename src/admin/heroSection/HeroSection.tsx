import "../../css.files/salonSettingsCss/heroSection.css";
import { useEffect } from "react";
import { useHeroStore } from "../../store/hero.store";
import Hero from "../../pages/Hero";

const HeroSection = () => {
      
    const { getHeroImages, clearErrors } = useHeroStore();
    
    useEffect(() => {
       clearErrors();
       getHeroImages();  
    }, []);

    return (
        <>
         <div className="hero_setting_section">
             
            <div className="current_hero">
                <h3>Current Hero</h3>
                <div className="hero">
                    <Hero />
                </div>
            </div>
         </div>
        </>
    )
}

export default HeroSection;