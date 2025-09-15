import React, { useState } from "react";
import axios from 'axios';
import './css/updateProduct.css'; // Import the CSS file

function UpdateProduct(props) {
    const [name, setName] = useState(props.product.name);
    const [company, setCompany] = useState(props.product.company);
    const [category, setCategory] = useState(props.product.category);
    const [picture, setPicture] = useState(props.product.picture);
    const [price, setPrice] = useState(props.product.price);
    const [id, setId] = useState(props.product._id);

    const headers = {
        'Authorization': `Bearer ${localStorage.getItem("userToken")}`
    };
    const productData = {
         id, name, company, category, picture, price 
        };

    async function update() {
        try {
            const response = await axios.put("http://localhost:1234/api/product", productData, { headers });
            props.setProduct(null);
            props.getProducts();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="container">
            <h2 className="header">עדכון מוצר</h2>
            <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                required
                placeholder="שם מוצר"
            /><br />

            <input
                className="input"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                type="text"
                placeholder="חברה"
            /><br />

            <label className="label">קטגוריה</label><br />
            <select
                className="select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option>מוצרי יסוד</option>
                <option>פרות וירקות</option>
                <option>מוצרי חלב</option>
                <option>שימורים</option>
                <option>מאפים</option>
                <option>מתוקים</option>
                <option>משקאות</option>
                <option>נקין</option>
                <option>תינוקות</option>
            </select><br />

            <input
                className="input"
                value={picture}
                placeholder="נא להכניס תמונת מוצר"
                onChange={(e) => setPicture(e.target.value)}
            /><br />

            <input
                className="input"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                type="number"
                required
                placeholder="מחיר"
            /><br />

            <button className="button" onClick={update}>עדכון</button>
        </div>
    );
}

export default UpdateProduct;
