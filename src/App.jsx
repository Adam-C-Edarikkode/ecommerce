import {Routes,Route} from 'react-router'
import {HomePage} from './pages/HomePage.jsx'
import {Tracking} from './pages/Tracking.jsx'
import {Orders} from './pages/Orders.jsx'
import {CheckoutPage} from './pages/CheckoutPage.jsx'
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
