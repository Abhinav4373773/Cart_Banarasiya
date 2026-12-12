import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify';
import "../App.css"

export const ProductDetailPage = () => {
    const {id} = useParams();
    const [data,setData] =useState(null);
    const [loading, setLoading] = useState(true);
    const [error,setError] = useState(false);

    useEffect(()=>{
        const fetchResponse = async()=>{
            setLoading(true);
            setError(false);
            setData(null);
            const toastId = toast.loading("Fetching Product Details...");
            try {
                const response = await axios.get(`http://localhost:8080/api/product/${id}`);
                console.log(response.data);
                setData(response.data);
                toast.update(toastId,{
                    render:"Product Loaded Successfully",
                    type:'success',
                    isLoading:false,
                    autoClose:1500
                })
            } catch (error) {
                console.log(error);
                setError(true);
                toast.update(toastId,{
                    render:"Failed to load the Product",
                    type:'error',
                    isLoading:false,
                    autoClose:1500
                })
            }finally{
                setLoading(false);
            }
        }
        fetchResponse();
    },[id])
    if(loading){
        return(
            <div>Loding Product Details</div>
        )
    }
    if(!data || error){
        return(
            <div>Unable to fetch the product Details.</div>
        )
    }
  return (
      <div className='productWrapper'>
          <img className='productImage' src='data:image/jpeg;base64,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' alt='Image'/>
          <div className='detailWrapper'>
              <div>{data.productCategory}</div>
              <div>{data.productName}</div>
              <div>Avalibility: {data.available ? "Available" : "Out of Stock"}</div>
              <div>Description: {data.productDescription}</div>
              <div>Brand: {data.productBrand}</div>
              <div>Price: {data.productPrice}</div>
          </div>
      </div>
  )
}
