import React, { useState } from "react";
import axios from 'axios';
import './css/addProducts.css';

function Product() {
    const [code, setCode] = useState("");
    const [name, setName] = useState("");
    const [company, setCompany] = useState("");
    const [category, setCategory] = useState("");
    const [picture, setPicture] = useState("");
    const [price, setPrice] = useState("");

    async function AddProduct(e) {
        e.preventDefault();
    
        const productData = {
            code, name, company, category, picture, price
        };

        const headers = {
            'Authorization': `Bearer ${localStorage.getItem("userToken")}`
        };

        try {
            const response = await axios.post("http://localhost:1234/api/product", productData, { headers });
            console.log(productData);
            alert("מוצר נוסף בהצלחה!");
        } catch (error) {
            alert("duplicate code");
        }
    }

    return (
        <>
        <div className="container-add">
            <form onSubmit={AddProduct}>
            <input 
                    className="input-field" 
                    onChange={(e) => setCode(e.target.value)} 
                    type="number" 
                    placeholder="קוד" 
                    required 
                />
                <input 
                    className="input-field" 
                    onChange={(e) => setName(e.target.value)} 
                    type="text" 
                    placeholder="שם מוצר" 
                    required 
                /><br/>
                <input 
                    className="input-field" 
                    onChange={(e) => setCompany(e.target.value)} 
                    type="text" 
                    placeholder="חברה" 
                />
                <select 
                    className="input-field" 
                    onChange={(e) => setCategory(e.target.value)} 
                >
                    <option>מוצרי יסוד</option>
                    <option>פרות וירקות</option>
                    <option>מוצרי חלב</option>
                    <option>שימורים</option>
                    <option>מאפים</option>
                    <option>מתוקים</option>
                    <option>משקאות</option>
                    <option>נקיון</option>
                    <option>תינוקות</option>
                </select><br/>
                <input 
                    className="input-field" 
                    onChange={(e) => setPicture(e.target.value)} 
                    placeholder="תמונה" 
                />
                <input 
                    className="input-field" 
                    onChange={(e) => setPrice(e.target.value)} 
                    type="double" 
                    placeholder="מחיר" 
                    required 
                /><br/>
                <button className="btn-add" type="submit">להוספת המוצר</button>
            </form></div>
        </>
    );
}

export default Product;
