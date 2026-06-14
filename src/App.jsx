import {Routes,Route} from 'react-router'
import {useEffect,useState} from 'react';
import axios from 'axios';
import {HomePage} from './pages/home/HomePage.jsx'
import {Tracking} from './pages/tracking/Tracking.jsx'
import {Orders} from './pages/orders/Orders.jsx'
import {CheckoutPage} from './pages/checkout/CheckoutPage.jsx'
import './App.css'

function App() {
  
  const [cart, setCart] = useState([]);

  useEffect(()=>{
    axios.get("/api/cart-items?expand=product")
        .then((response)=>{
            setCart(response.data);
        });    
  },[]);

  return (
    <Routes>
      <Route index element={<HomePage cart = {cart}/>} />
      <Route path="checkout" element={<CheckoutPage cart={cart}/>} />
      <Route path="tracking" element={<Tracking cart={cart}/>} />
      <Route path="orders" element={<Orders cart={cart}/>} />
    </Routes>
  )
}

export default App
