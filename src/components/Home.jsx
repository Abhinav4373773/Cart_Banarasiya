import React, { useEffect } from 'react'
import '../App.css';
import axios from 'axios';



export const Home = ({data, setData, addProduct}) => {
    async function fetchData(){
        try {
            const response = await axios.get("http://localhost:8080/api/all/product");
            setData(response.data);
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(()=>{
        fetchData();
    },[])
  return (
    <div className='productCardWarpper'>
        {data.map((product,idx)=>(
        <div key={idx} className='productCard'>
          <div>{product.productName}</div>
          <div>{product.productDescription}</div>
          <div>{product.productPrice}</div>
        </div>
      ))}
      <button onClick={addProduct}>Add Product</button>
    </div>
  )
}
