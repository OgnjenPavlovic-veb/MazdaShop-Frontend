import "../../css.files/salonSettingsCss/editHero.css";
import React, { useEffect, useState } from "react";
import { useHeroStore } from "../../store/hero.store";
import { Trash2, Upload, Plus } from "lucide-react";

const EditHero = () => {

    const { heroImages, getHeroImages, deleteHeroImage, addNewHeroImage, loading, clearErrors } = useHeroStore();

    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    
    useEffect(() => {
        clearErrors();
        getHeroImages();
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    }

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile) return;

        const success = await addNewHeroImage(selectedFile);
        if (success) {
            setSelectedFile(null);
            setPreviewUrl(null);
            getHeroImages();
        }
    }

    const handleDelete = async (heroImageId: string) => {
        const success = await deleteHeroImage(heroImageId);
        if (success) {
            getHeroImages();
        }
    }

    return (
        <>
        <div className="edit_hero_section_container">
           <h2>Hero Section Management</h2>

           <form className="add_hero_form" onSubmit={handleUpload}>
            <div className="file_input_wrapper">
                <label htmlFor="heroFileُUpload" className="file_custom_label">
                 <Upload size={18} />
                   {selectedFile ? selectedFile.name : "Choose hero image..."}
                </label>

                <input type="file" id="heroFileُUpload" accept="image/*"
                  onChange={handleFileChange} style={{ display: "none" }}/>
            </div>

            {previewUrl && (
                    <div className="hero_preview_container">
                        <img src={previewUrl} alt="Preview" className="hero_preview_img" />
                    </div>
                )}

                <button type="submit" className="add_hero_submit_btn" disabled={!selectedFile || loading}>
                    <Plus size={18} /> {loading ? "Uploading..." : "Add to Slider"}
                </button>
           </form>

           <div className="divider"></div>

           <div className="hero_Images_list">
              {loading && heroImages.length === 0 ? (
                   <div className="loading_div_carList">
                        <div className="spiner_div"></div>
                        <h1>Loading...</h1>
                    </div>
                ) : heroImages.length > 0 ? (
                 heroImages.map((img, index) => (
                    <div className="image_hero_box" key={img._id}>
                        <span className="image_index_badge">#{index + 1}</span>
                        <img src={img.imageUrl} alt={`Slide ${index + 1}`} />
                        <div className="image_hero_actions">
                            <button type="button" className="delete_hero_btn" onClick={() => handleDelete(img._id)}
                                title="Delete image">
                                    <Trash2 size={16} /> Delete
                                </button>
                        </div>
                    </div>
                 ))
                ) : (
                    <p className="no_images_text">No hero images found. Add your first image above.</p>
                )}     
           </div>
        </div>
        </>
    )
}

export default EditHero;