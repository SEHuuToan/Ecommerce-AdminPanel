import React, { useState } from "react";
import { Button, message } from 'antd';
import './css/SignUp.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios";
import { axiosPost } from "../utils/axiosUtils";

interface User {
    username: string,
    password: string,
}
const SignUp: React.FC = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User>({
        username: '',
        password: '',
    });
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setUser((prevUser) => ({ ...prevUser, [name]: value }));
    };
    const handleSignUpAccount = async () => {
        if (!user.username.trim() || !user.password) {
            message.error("Username and password are required");
            return;
        }
        if (user.password.length < 6) {
            message.error("Password must be at least 6 characters");
            return;
        }
        try {
            // Same base URL as login (VITE_BACK_END_URL_API) -> POST /auth/sign-up
            const resultSignup = await axiosPost('auth/sign-up', user);
            if (resultSignup.data?._id) {
                message.success("Create Successfull!");
                navigate("/login")
            } else {
                message.error("Create Fail. Please try again!");
            }
        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                const data = error.response.data;
                const reason = typeof data === "string" && data ? data : "Create Fail. Please try again!";
                message.error(error.response.status < 500 ? reason : "Something wrong with server.");
            } else {
                message.error("Cannot connect to server. Is the backend running?");
            }
        }
    }
    return (
        <div className="signup">
            <div className="signup-container">
                <h1>Sign Up</h1>
                <div className="signup-field">
                    <input 
                        type="text" 
                        name="username"
                        placeholder="Your Name" 
                        value={user.username}   
                        onChange={handleInputChange}/>
                    <input 
                        type="password"  
                        name="password" 
                        placeholder="Password" 
                        value={user.password}   
                        onChange={handleInputChange}/>
                </div>
                <Button type="primary" onClick={handleSignUpAccount}>
                    Continue
                </Button>
                <p className="signup-login">Already have an account? <Link to="/login">Login</Link></p>
                <div className="signup-agree">
                    <input type="checkbox" name="" id="" />
                    <p>By continue, i agree to the term of use & privacy policy.</p>
                </div>
            </div>
        </div>
    );
}
export default SignUp