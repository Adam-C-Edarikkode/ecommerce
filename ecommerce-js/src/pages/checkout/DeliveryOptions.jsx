import dayjs from "dayjs";
import "./CheckoutPage.css";
import { formatMoney } from "../../utilities/money";
import axios from "axios";

export function DeliveryOptions({ item, deliveryOptions ,loadCart  }) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((option) => {
        let priceString = "FREE Shipping";
        if (option.priceCents > 0) {
          priceString = `${formatMoney(option.priceCents)} - Shipping`;
        }

        return (
          <div
            className="delivery-option"
            key = {option.id}
            onClick = {async () => {
              await axios.put(`/api/cart-items/${item.productId}`, {
                deliveryOptionId: option.id
              });
              await loadCart();

            }}
          >
            <input
              type="radio"
              checked={option.id === item.deliveryOptionId}
              className="delivery-option-input"
              name={`delivery-option-${item.productId}`}
              onChange={()=>{}}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(option.estimatedDeliveryTimeMs).format("dddd, MMMM D")}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
