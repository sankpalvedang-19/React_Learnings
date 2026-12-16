import { useRef } from "react";
import {React, useState } from "react";

const Form = () => {

    let formRef = useRef({});

    const [products, setProducts] = useState({});

    console.log("Products: ",products)

    
    const handleSubmit= (e)=>{
        e.preventDefault();
        
        let obj = {
          pName: formRef.current.productName.value,
          price: formRef.current.price.value,
          category: formRef.current.category.value,
          image: formRef.current.image.value
        }
        setProducts(obj);
        
      }
      
    
    return (
        <div className="w-80">
      <form
      onSubmit={handleSubmit}
      className="bg-white rounded flex flex-col p-6 w-80 gap-5">
        <input
        ref={(e)=> formRef.current.productName = e}
          className="p-2 border border-gray-500 rounded"
          type="text"
          placeholder="Product name"
        />
        <input
        ref={(e)=> formRef.current.price = e}
          className="p-2 border border-gray-500 rounded"
          type="text"
          placeholder="Product Price"
        />
        <span>Select Category: </span>
        <select 
        ref={(e)=> formRef.current.category = e}
        className="p-2 border border-gray-500 rounded">
          <option value="Mens">Men</option>
          <option value="Womens">Women</option>
          <option value="KIDS">Kids</option>
        </select>
        <input
          ref={(e)=> formRef.current.image = e}
          className="p-2 border border-gray-500 rounded"
          type="url"
          placeholder="image"
        />
        <button className="p-2 bg-blue-600 text-white rounded">CREATE</button>
      </form>

      <h1>Product Name: {products.pName}</h1>
      <h1>Product Price: {products.price}</h1>
      <h1>Product Category: {products.category}</h1>
      <h1>Product Image: {products.image}</h1>


    </div>
  );
};

export default Form;
