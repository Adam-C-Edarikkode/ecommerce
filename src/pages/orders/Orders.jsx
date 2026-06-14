import "./Orders.css";
import { Header } from "../../components/Header.jsx";
import axios from "axios";
import { useState, useEffect,Fragment } from "react";
import { OrdersGrid } from "./OrdersGrid.jsx";

export function Orders({ cart }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    axios.get("/api/orders?expand=products").then((response) => {
      setOrders(response.data);
    });
  }, []);

  return (
    <Fragment>
      <title>Orders</title>

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>
          {<OrdersGrid orders={orders} />}
        
      </div>
    </Fragment>
  );
}
