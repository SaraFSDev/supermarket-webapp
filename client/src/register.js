import React, { useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"
import './css/register.css'

function Register() {
    const [fullName, setFullName] = useState("")
    const [name, setName] = useState("")
    const [password, setPassword] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const navigate = useNavigate()

    async function sentData(e) {
        e.preventDefault();
        const userData={
            fullName, name, password, email, phone 
        };
        try {
            const response = await axios.post("http://localhost:1234/api/user/register",userData)
            navigate("/login")
        }
        catch (error) {
            setName("")
            alert("duplicate user!")
            console.error(error)
        }
    }

    return (
        <div className="register-container">
            <form onSubmit={sentData} className="register-form">
                <h1 className="register-title">הרשמה</h1>
                <input className="register-input" id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} type="text" required placeholder="שם" /><br /><br />
                <input className="register-input" value={name} onChange={(e) => setName(e.target.value)} type="text" required placeholder="תעודת זהות" /><br /><br />
                <input className="register-input" value={password} onChange={(e) => setPassword(e.target.value)} type="password" required placeholder="סיסמה" /><br /><br />
                <input className="register-input" value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="מייל" /><br /><br />
                <input className="register-input" value={phone} onChange={(e) => setPhone(e.target.value)} type="text" required placeholder="טלפון" /><br /><br />
                <button type="submit" className="register-button">להרשמה</button>
            </form>
        </div>
    )
}
export default Register;
