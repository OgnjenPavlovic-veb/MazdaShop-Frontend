import "../css.files/profileCss/profileSettings.css";
import { ArrowLeft } from "lucide-react";
import { useUserStore } from "../store/user.store";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfileSettings = () => {
    const { loading, error, changePassword, updateProfile, user, clearErrors } = useUserStore();
    const navigate = useNavigate();

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword]= useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    
    useEffect(() => {
      if (!user) return;  
      clearErrors();
      setFirstName(user.firstName);
      setLastName(user.lastName);
    },[user]);

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !(user as any)._id) return;

        const userId = (user as any)._id;
        const success = await updateProfile(userId, { firstName, lastName  });
        if (success) {
            clearErrors();
            console.log("Profile updated.");
        }
    }

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !(user as any)._id) return;

        const userId = (user as any)._id;
        const success = await changePassword(userId, currentPassword, newPassword, passwordConfirm);
        if (success) {
            clearErrors();
            setCurrentPassword("");
            setNewPassword("");
            setPasswordConfirm("");
            console.log("Password changed.");
        }
    }

    return (
        <>
        {loading ? (
         <div className="loading_div_carList">
           <div className="spiner_div"></div>
             <h1>Loading...</h1>
          </div>
        ) : ( 
        <div className="profile_setting_container">
            <div className="settings_profile_header">
                <h2>Profile settings</h2>
                 <button className="back_profile_btn" onClick={() => navigate("/profile")}>
                     <ArrowLeft size={18} />
                  </button>
            </div>

            <div className="profile_settings_forms">
                {error && (<p className="profile_error_msg">{error}</p>)}
                <form className="update_profile_form" onSubmit={handleUpdateProfile}>
                    <label className="update_profile_form_label">FirstName
                        <input type="text" placeholder="FirstName" value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}/>
                    </label>
                    <label className="update_profile_form_label">LastName
                        <input type="text" placeholder="LastName" value={lastName}
                        onChange={(e) => setLastName(e.target.value)}/>
                    </label>
                    <div className="btn_profile_div">
                        <button type="submit">Update</button>
                    </div>
                </form>

                <form className="change_password_form" onSubmit={handleChangePassword}>
                    <label className="change_password_label">Current password
                        <input type="password" placeholder="********" value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}/>
                    </label>

                    <label className="change_password_label">New Password
                        <input type="password" placeholder="********" value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}/>
                    </label>

                    <label className="change_password_label">New Password Confirm
                        <input type="password" placeholder="********" value={passwordConfirm}
                        onChange={(e) => setPasswordConfirm(e.target.value)}/>
                    </label>

                    <div className="btn_profile_div">
                        <button type="submit">Change</button>
                    </div>
                </form>
            </div>
 
        </div>
        )}
        </>
    )
}

export default ProfileSettings;