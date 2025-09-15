import React, { useState } from "react";
import axios from 'axios'

async function DeleteProduct(product, getProducts) {
    const headers = {
        'Authorization': `Bearer ${localStorage.getItem("userToken")}`
    };

    const id = product._id
    const response = await axios.delete(`http://localhost:1234/api/product/${id}`, { headers });
    getProducts()
    return;
}
export default DeleteProduct