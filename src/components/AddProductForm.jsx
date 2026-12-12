import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../App.css';

export const AddProductForm = () => {
    const [formdata, setFormData] = useState({
        productName:"",
        productDescription:"",
        productPrice:0,
        productBrand:"",
        productCategory:"",
        releaseDate:"",
        available:false,
        quantity:0
    });
    const navigate = useNavigate();

    function handleFormDataChange(e){
        const {name, value, type, checked}=e.target;
        setFormData(prev=>({
            ...prev,
            [name]: type==="checkbox" ? checked : type==="number" ? Number(value) : value
        }))
    }
    function handleFromSubmit(e){
        e.preventDefault();
        console.log("Submit handler called");
        const addData = async(formdata)=>{
            try {
                const response=await axios.post("http://localhost:8080/api/add/Product",formdata);
                toast.success(typeof response.data==="string" ? response.data : "Product Added Successfully.",{
                    autoClose: 2000,
                    onClose: ()=>navigate("/")
                }
                );
            } catch (error) {
                console.log(error);
                toast.error("Error occur while adding Product.");
            }
        }
         addData(formdata);
    }

  return (
      <>
          <div className='form'>
              <label>
                ProductName: 
                <input type="text" placeholder='Enter Product Name' name='productName' value={formdata.productName} onChange={handleFormDataChange} />
              </label>
              <label>
                Product Description:
                <input type="text" placeholder='Enter Product Description' name='productDescription' value={formdata.productDescription} onChange={handleFormDataChange} />
              </label>
              <label>
                Product Category:
                <input type="text" placeholder='Enter Product Category' name='productCategory' value={formdata.productCategory} onChange={handleFormDataChange} />
              </label>
              <label>
                Product Brand: 
                <input type="text" placeholder='Enter Product Brand' name='productBrand' value={formdata.productBrand} onChange={handleFormDataChange} />
              </label>
              <label>
                Product Price:
                <input type="number" placeholder='0' name='productPrice' value={formdata.productPrice} onChange={handleFormDataChange} />
              </label>
              <label>
                Product Available: 
                <input type="checkbox" name='available' checked={formdata.available} onChange={handleFormDataChange} />
              </label>
              <label>
                Product Released on:
                <input type="date" name='releaseDate' value={formdata.releaseDate} onChange={handleFormDataChange} />
              </label>
              <label>
                Product Quantity:
                <input type="number" placeholder='0' name='quantity' value={formdata.quantity} onChange={handleFormDataChange} />
              </label>
          </div>
          <button onClick={handleFromSubmit}>Submit</button>
      </>
  )
}
