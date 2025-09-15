import React, { useEffect, useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import { MdAddShoppingCart } from "react-icons/md";

function ProductsList() {
    const [listProducts, setListProducts] = useState([])
    const navigate = useNavigate()
    async function getProducts() {
        try {
            const response = await axios.get("http://localhost:1234/api/product")
            const headers = {
                'Authorization': `Bearer ${localStorage.getItem("userToken")}`
            };
            setListProducts(response.data)
        }
        catch (error) {
            console.error(error)
        }
    }
    useEffect(() => {
        getProducts()
    }, [])

    async function AddToBasket(productRef) {
        try {
            const headers = {
                'Authorization': `Bearer ${localStorage.getItem("userToken")}`
            }

            const response = await axios.post("http://localhost:1234/api/basket", { productRef }, { headers });
        }
        catch (error) {
            alert("unauthorizied user!")
        }
    }

    const allProducts = () => {
        return (<>
            <div className="product-list">
                {listProducts.map((product, index) => {
                    return <div key={index} className="product-card">{"שם המוצר:"} {product.name}<br />
                        <p>מחיר: {`${product.price} ש"ח`}</p>
                        {<img width="100px" height="100px" src={`/pictures/${product.picture}`} />}
                        <button onClick={() => AddToBasket(product._id)}><MdAddShoppingCart /></button>
                    </div>
                })}
                <button className="btn" onClick={() => {
                    if (localStorage.getItem("userToken") != "")
                        navigate('/basket')
                    else 
                        { alert("unauthorizied user!") }
                }}>סל קניות</button>
            </div>
        </>
        )
    }
    return (<>
        {listProducts ? allProducts() : <div></div>}
    </>)
}

export default ProductsList
