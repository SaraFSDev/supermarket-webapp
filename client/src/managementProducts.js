import React, { useState, useEffect } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import DeleteProduct from "./deleteProduct";
import UpdateProduct from "./updateProduct";
import './css/managementProducts.css';

function ManagementProducts() {
    const [listProducts, setListProducts] = useState([])
    const [product, setProduct] = useState(null)
    const navigate = useNavigate()

    const headers = {
        'Authorization': `Bearer ${localStorage.getItem("userToken")}`
    };

    useEffect(() => {
        getProducts()
    }, [])

    async function getProducts() {
        try {
            const response = await axios.get("http://localhost:1234/api/product", { headers });
            setListProducts(response.data);
        }
        catch (error) {
            console.error(error)
        }
    }

    const allProducts = () => {
        return (
            <div className="product-list">
                {listProducts.map((product, index) => {
                    return (
                        <div key={index} className="product-card">
                            <h3 className="product-name">שם המוצר: {product.name}</h3>
                            <p>קוד: {product.code}</p>
                            <p>מחיר: {`${product.price} ש"ח`}</p>
                            <img className="product-image" src={`/pictures/${product.picture}`} alt={product.name} />
                            <div className="button-group">
                                <button className="delete-button" onClick={() => {
                                    if (localStorage.getItem("userToken") != "")
                                        DeleteProduct(product, getProducts)
                                    else { alert("unauthorizied user!") }
                                }}>מחיקה</button>
                                <button className="update-button" onClick={() => {
                                    if (localStorage.getItem("userToken") != "")
                                        setProduct(product)
                                    else { alert("unauthorizied user!") }
                                }}>עדכון</button>
                            </div>
                        </div>
                    )
                })}
            </div>
        );
    }

    return (
        <>
            {product ? (
                <UpdateProduct product={product} id={product.id} setProduct={setProduct} getProducts={getProducts} />
            ) : (
                <>
                    <div className="ezer"></div>
                    {listProducts.length ? allProducts() : <div>אין מוצרים זמינים</div>}
                </>
            )}
            {!product ? (
                <button className="add-product-button" onClick={() => navigate('/addProducts')}>הוספת מוצר</button>) : <div></div>}
        </>
    )
}

export default ManagementProducts;
