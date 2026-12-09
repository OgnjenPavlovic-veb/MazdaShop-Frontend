import "../css.files/login.css";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/user.store";

interface loginProps {
    onClose: () => void;
}

const Login = ({ onClose }: loginProps) => {

    const { loading, error, login, clearErrors } = useUserStore();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        clearErrors();
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await login( email, password );

        if (success) {
            setEmail("");
            setPassword("");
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
                 <div className="login_container">
                    <button type="button" className="login_x_btn" onClick={onClose}>✖</button>
                    <h2>Sign in</h2>
                    {error && ( <p className="register-login_error_msg">{error}</p>)}
                    <form className="login_form" onSubmit={handleLogin}>
                        <label>Email
                            <input type="text" placeholder="user123@gmail.com" value={email}
                            onChange={(e) => setEmail(e.target.value)}/>
                        </label>

                        <label>Password
                            <input type="password" placeholder="********" value={password}
                            onChange={(e) => setPassword(e.target.value)}/>
                        </label>
                            <button type="submit" className="signUp_btn_loginForm">
                                {loading ? "Loading..." : "Sign in"}
                            </button> 
                    </form>
                 </div>
            </div>
        )}
        </>
    )
}

export default Login;