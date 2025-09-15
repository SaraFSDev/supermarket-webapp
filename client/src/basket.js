import React, { useState, useEffect } from "react";
import axios from "axios";
import './css/basket.css';

function Basket() {
    const [basketProduct, setbasketProduct] = useState([]);
  

    useEffect(() => {
        basketUser();
    }, []);


    async function basketUser() {
        const headers = {
            'Authorization': `Bearer ${localStorage.getItem("userToken")}`
        };
        try {
            const response = await axios.get("http://localhost:1234/api/basket", { headers });
            setbasketProduct(response.data);
        }
        catch (error) {
            console.error(error);
        }
    }

    async function deleteBasket(basketId) {
        const headers = {
            'Authorization': `Bearer ${localStorage.getItem("userToken")}`
        };
        try {
            const id = basketId;
            await axios.delete(`http://localhost:1234/api/basket/${id}`, { headers });
            basketUser();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="basket-container">
            {basketProduct.length === 0?
            (<div>הסל שלך ריק</div>):
            (basketProduct.map((p, i) => (
                <div key={i} className="basket-item">
                    <div>
                        <h3 className="product-name">שם המוצר: {p.productRef.name}</h3>
                        <p className="p">קוד: {p.productRef.code}</p>
                        <p className="p">מחיר: {`${p.productRef.price} ש"ח`}</p>
                    </div>
                    <img width="120px" height="100px" src={`/pictures/${p.productRef.picture}`} alt={p.productRef.name} />
                    <button className="delete" onClick={() => deleteBasket(p._id)}>מחיקה</button>
                </div>
            )))}

        </div>
    );
}

export default Basket;
