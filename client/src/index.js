import React from 'react';
import ReactDOM from 'react-dom/client';
// import App from './App';
import Register from './register';
import Login from './login';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Product from "./addProduct";
import ProductsList from './productsList';
import ManagementProducts from './managementProducts';
import UpdateProduct from './updateProduct';
import Layout from './layout';
import Basket from './basket';
import HomePage from './homePage'


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index path='/' element={<HomePage />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/addProducts' element={<Product />} />
          <Route path='/productsList' element={<ProductsList />} />
          <Route path='/managementProducts' element={<ManagementProducts />} />
          <Route path='/updateProduct' element={<UpdateProduct />} />
          <Route path='/basket' element={<Basket />} />
        </Route>
      </Routes>
    </Router>
  </React.StrictMode>
);
