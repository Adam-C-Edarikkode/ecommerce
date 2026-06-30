import { it, expect,  vi,  } from "vitest";
import { PaymentSummary } from "./PaymentSummary";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import axios from "axios";
import { MemoryRouter } from "react-router";

vi.mock("axios");
const navigate =  vi.fn();
vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useNavigate: () => navigate,
  };
});

let loadCart = vi.fn();
let user = userEvent.setup()
const paymentSummary = {
  totalItems: 11,
  productCostCents: 16010,
  shippingCostCents: 0,
  totalCostBeforeTaxCents: 16010,
  taxCents: 1601,
  totalCostCents: 17611,
};

it("display payment summary correctly", async () => {
  render(
    <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
    </MemoryRouter>
    
  );
  expect(screen.getAllByText("$160.10").length).toBe(2);
  expect(screen.getByText("$0.00")).toBeInTheDocument();
  expect(screen.getByText("$16.01")).toBeInTheDocument();
  expect(screen.getByText("$176.11")).toBeInTheDocument();

  const placeYourOrder = screen.getByTestId("place-order-button")
  await user.click(placeYourOrder);
  expect(axios.post).toHaveBeenCalledWith('/api/orders')
  expect(loadCart).toHaveBeenCalled()
  expect(navigate).toHaveBeenCalledWith('/orders');
});
