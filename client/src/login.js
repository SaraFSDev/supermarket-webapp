import React, { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import './css/login.css'

function Login() {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    async function sentData(e) {
        e.preventDefault();
        const userData={
            name, password
        }
        try {
            const response = await axios.post("http://localhost:1234/api/user/login",userData);
            localStorage.setItem("userToken", response.data);
            navigate("/productsList");
        }
         catch (error) {
            alert("User not exist!");
            navigate("/register")
            setName("");
            setPassword("");
        }
    }

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={sentData}>
                {<h1>כניסה</h1>}
                <input
                    className="login-input"
                    id="id"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    required
                    placeholder="תעודת זהות"
                />
                <input
                    className="login-input"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    required
                    placeholder="סיסמה"
                />
                <button type="submit">לכניסה</button>
            </form>
        </div>
    );
}

export default Login;
