import { it, expect, describe, vi, beforeEach } from "vitest";
import { HomePage } from "./HomePage"; 
import { render, screen, within,waitFor } from "@testing-library/react";
import axios from "axios";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";

vi.mock("axios");
let loadCart;
let user = userEvent.setup()

describe("HomePage component", () => {
  beforeEach(() => {
    loadCart = vi.fn();
    user = userEvent.setup()
    axios.get.mockImplementation(async (urlPath) => {
      if (urlPath === "/api/products") {
        return {
          data: [
            {
              id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
              image: "images/products/athletic-cotton-socks-6-pairs.jpg",
              name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
              rating: {
                stars: 4.5,
                count: 87,
              },
              priceCents: 1090,
              keywords: ["socks", "sports", "apparel"],
            },
            {
              id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
              image: "images/products/intermediate-composite-basketball.jpg",
              name: "Intermediate Size Basketball",
              rating: {
                stars: 4,
                count: 127,
              },
              priceCents: 2095,
              keywords: ["sports", "basketballs"],
            },
          ],
        };
      }
    });
  });
  it("display the products  correct", async () => {
    render(
      <MemoryRouter>
        <HomePage cart={[]} loadCart={loadCart} />
      </MemoryRouter>,
    );
    const productContainers = await screen.findAllByTestId("product-container");

    expect(productContainers.length).toBe(2);

    expect(
      within(productContainers[0]).getByText(
        "Black and Gray Athletic Cotton Socks - 6 Pairs",
      ),
    ).toBeInTheDocument();
    expect(
      within(productContainers[1]).getByText(
        "Intermediate Size Basketball",
      ),
    ).toBeInTheDocument();
    
    const addToCartButtons = await screen.findAllByTestId("add-to-cart-button");

    

    expect(addToCartButtons.length).toBe(2);

    
    await user.click(within(productContainers[0]).getByTestId("plus-icon"));
    await user.click(addToCartButtons[0]);
    expect(screen.getAllByTestId("quantity-selector")[0]).toHaveTextContent('2');

    await user.click(within(productContainers[0]).getByTestId("minus-icon"));
    await user.click(addToCartButtons[0]);
    expect(screen.getAllByTestId("quantity-selector")[0]).toHaveTextContent('1');
    
    await user.click(within(productContainers[1]).getByTestId("minus-icon"));
    await user.click(addToCartButtons[1]);
    expect(screen.getAllByTestId("quantity-selector")[1]).toHaveTextContent('1');

    expect(axios.post).toHaveBeenNthCalledWith(1,"/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 2,
    });

    expect(axios.post).toHaveBeenNthCalledWith(2,"/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 1,
    });

    expect(axios.post).toHaveBeenNthCalledWith(3,"/api/cart-items", {
      productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 1,
    });
    await waitFor(() => {
  expect(axios.post).toHaveBeenCalledTimes(3);
  expect(loadCart).toHaveBeenCalledTimes(3);
});
  });
});
