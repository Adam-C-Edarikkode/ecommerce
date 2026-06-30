import {Routes,Route} from 'react-router'
import {useEffect,useState} from 'react';
import axios from 'axios';
import {HomePage} from './pages/home/HomePage.tsx'
import {Tracking} from './pages/tracking/Tracking.tsx'
import {Orders} from './pages/orders/Orders.tsx'
import {CheckoutPage} from './pages/checkout/CheckoutPage.tsx'
import './App.css'

function App() {
  
  const [cart, setCart] = useState([]);

  /* const loadCart =  async () => {
      const response = await axios.get("/api/cart-items?expand=product");
      setCart(response.data);
    } */

  const loadCart = async () => {
    try {
      const response = await axios.get("/api/cart-items?expand=product");
      setCart(response.data);
    } catch (error) {
      console.error("Failed to load cart:", error);
    }
  };

  useEffect(()=>{ 

    const loadCart = async () => {
    try {
      const response = await axios.get("/api/cart-items?expand=product");
      setCart(response.data);
    } catch (error) {
      console.error("Failed to load cart:", error);
    }
  };

    loadCart();  
  },[]);

  return (
    <Routes>
      <Route index element={<HomePage cart = {cart} loadCart={loadCart}/>} />
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart}/>} />
      <Route path="tracking" element={<Tracking cart={cart}/>} />
      <Route path="orders" element={<Orders cart={cart}/>} />
    </Routes>
  )
}

export default App
