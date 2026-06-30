import "./CheckoutPage.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { CheckoutHeader } from "./CheckoutHeader.jsx";
import { OrderSummary } from "./OrderSummary.jsx";
import { PaymentSummary } from "./PaymentSummary.jsx";

export function CheckoutPage({ cart ,loadCart}) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {

    const fetchCheckoutData = async ()=>{
      let response = await axios.get("/api/delivery-options?expand=estimatedDeliveryTime")
      setDeliveryOptions(response.data);

    }

    fetchCheckoutData();

  },[]); 

  useEffect(() => {

    const fetchCheckoutData = async ()=>{
      let response = await axios.get("/api/payment-summary")
      setPaymentSummary(response.data);

    }

    fetchCheckoutData();

  }, [cart]);

  return (
    <>
      <title>Checkout</title>

      <CheckoutHeader cart={cart}/>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          
          <OrderSummary cart={cart}  deliveryOptions={deliveryOptions}  loadCart={loadCart}/>

          {paymentSummary && <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />}
        </div>
      </div>
    </>
  );
}
