import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import axios from 'axios'
import { Route, Routes, useNavigate } from 'react-router-dom'
import { Home } from './components/Home'
import { AddProductForm } from './components/AddProductForm'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ProductDetailPage } from './components/ProductDetailPage'

function App() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  // useEffect(()=>{
  //   const responseData = async()=>{
  //     try {
  //       const response = await axios.get("http://localhost:8080/api/all/product");
  //       setData(response.data);
  //       console.log(response);
  //     } catch (error) {
  //       console.log("logging error: ",error)
  //     }
  //   }
  //   responseData();
  // },[])

  function handleProductAdd(e){
    navigate("/addProductFrom");
  }

  return (
    <>
      <Routes>
        <Route path='/' element={<Home data={data} setData={setData} addProduct={handleProductAdd}/>}/>
        <Route path='/AddProductFrom' element={<AddProductForm/>}/>
        <Route path='/product/:id' element={<ProductDetailPage/>}/>
      </Routes>
      <ToastContainer
        position='top-right'
        autoClose={3000}
        theme='colored'
        />
    </>
  )
}

export default App
