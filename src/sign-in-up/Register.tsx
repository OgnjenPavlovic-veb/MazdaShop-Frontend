import "../css.files/register.css";
import React, { useState, useEffect } from "react";
import { useUserStore } from "../store/user.store";
import { useNavigate } from "react-router-dom";

interface registerProps {
    onClose: () => void;
}

const Register = ({ onClose }: registerProps) => {

    const { loading, error, register, clearErrors } = useUserStore();
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");

    useEffect(() => {
       clearErrors();
    }, []);

    const handleRegister = async (e: React.FormEvent) => {
       e.preventDefault();

       const success = await register(
        firstName, lastName, email, password, passwordConfirm
       );

       if (success) {
        setFirstName("");
        setLastName("");
        setEmail("");
        setPassword("");
        setPasswordConfirm("");
        clearErrors();
        if (useUserStore.getState().user?.role === "admin") {
                navigate("/admin");
         } else {
            onClose();
         }
       }
    }

    return (
        <>
        {loading ? (
             <div className="loading_div">
                <div className="spiner_div"></div>
                <h1>Loading...</h1>
             </div>
        ) : (
         <div className="register-login_wrapper">
            <div className="register_container">
                <button type="button" className="register_x_btn" onClick={onClose}>✖</button>
                <h2>Sign up</h2>
                {error && ( <p className="register-login_error_msg">{error}</p>)}
                <form className="register_form" onSubmit={handleRegister}>
                    <label>FirstName
                        <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)}/>
                    </label>

                    <label>LastName
                        <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)}/>
                    </label>

                    <label>Email
                        <input type="text" value={email} placeholder="user123@gmail.com"
                        onChange={(e) => setEmail(e.target.value)}/>
                    </label>

                    <label>Password
                        <input type="password" value={password} placeholder="********"
                        onChange={(e) => setPassword(e.target.value)}/>
                    </label>

                    <label>Confirm Password
                        <input type="password" value={passwordConfirm} placeholder="********"
                        onChange={(e) => setPasswordConfirm(e.target.value)}/>
                    </label>
                    <button type="submit" className="signUp_btn_registerForm">
                        {loading ? "Loading..." : "Sign up"}
                        </button>
                </form>
            </div>
         </div>
         )}
        </>
    )
}

export default Register;