import dayjs from "dayjs";
import { formatMoney } from "../../utilities/money";
import "./CheckoutPage.css";
import { DeliveryOptions } from "./DeliveryOptions";
import axios from "axios";

export function OrderSummary({ cart, deliveryOptions, loadCart }) {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 &&
        cart.map((item) => {
          const selectedDeliveryOption = deliveryOptions.find((option) => {
            return option.id === item.deliveryOptionId;
          });

          return (
            <div className="cart-item-container" key={item.productId}>
              <div className="delivery-date">
                Delivery date:{" "}
                {selectedDeliveryOption
                  ? dayjs(
                      selectedDeliveryOption.estimatedDeliveryTimeMs,
                    ).format("dddd, MMMM D")
                  : "Not selected"}
              </div>

              <div className="cart-item-details-grid">
                <img className="product-image" src={item.product.image} />

                <div className="cart-item-details">
                  <div className="product-name">{item.product.name}</div>
                  <div className="product-price">
                    {formatMoney(item.product.priceCents)}
                  </div>
                  <div className="quantity-section">
                    <span >
                      Quantity:{" "}
                      {/* <span className="quantity-label">{item.quantity}</span> */}
                      
                    </span>
                    <div >
                        <button
                          className="minus-icon"
                          onClick={async () => {
                            if (item.quantity > 1)
                              {await axios.put(
                                `/api/cart-items/${item.productId}`,
                                {
                                  quantity: item.quantity - 1,
                                },
                              );
                              await loadCart();
                            }
                          }}
                        >
                          -
                        </button>

                        <span className="quantity-display">{item.quantity}</span>

                        <button
                          className="plus-icon"
                          onClick={async() => {
                            await axios.put(`/api/cart-items/${item.productId}`,
                                {
                                  quantity: item.quantity + 1,
                                },
                              );
                              await loadCart();
                          }}
                        >
                          +
                        </button>
                      </div>
                    {/* <span
                      className="update-quantity-link link-primary"
                      onClick={async () => {
                        await axios.put(`/api/cart-items/${item.productId}`, {
                          quantity: 1,
                        });
                        await loadCart();
                      }}
                    >
                      Update
                    </span> */}
                    <span
                      className="delete-quantity-link link-primary"
                      onClick={async () => {
                        await axios.delete(`/api/cart-items/${item.productId}`);
                        await loadCart();
                      }}
                    >
                      Delete
                    </span>
                  </div>
                </div>

                <DeliveryOptions
                  deliveryOptions={deliveryOptions}
                  item={item}
                  loadCart={loadCart}
                />
              </div>
            </div>
          );
        })}
    </div>
  );
}
