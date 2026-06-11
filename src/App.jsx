import {Routes,Route} from 'react-router'
import {HomePage} from './pages/home/HomePage.jsx'
import {Tracking} from './pages/tracking/Tracking.jsx'
import {Orders} from './pages/orders/Orders.jsx'
import {CheckoutPage} from './pages/checkout/CheckoutPage.jsx'
import './App.css'

function App() {

  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="tracking" element={<Tracking />} />
      <Route path="orders" element={<Orders />} />
    </Routes>
  )
}

export default App
