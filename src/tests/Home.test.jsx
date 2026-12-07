import {
  describe,
  test,
  expect,
  vi,
  beforeEach,
} from "vitest";

import {
  render,
  screen,
  within,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import App from "../App";
import Home from "../pages/Home";
import ProductContext from "../context/ProductContext";

import {
  mockProducts,
  mockStore,
  mockResponse,
} from "./mockData";

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(() => mockResponse([mockStore]))
  );
});

function renderHome(component = <Home />) {
  return render(
    <MemoryRouter>
      <ProductContext.Provider
        value={{
          products: mockProducts,
          loading: false,
          error: null,
        }}
      >
        {component}
      </ProductContext.Provider>
    </MemoryRouter>
  );
}

describe("Homepage", () => {
  test("displays store information from the backend", async () => {
    renderHome();

    expect(
      await screen.findByText(mockStore.description)
    ).toBeInTheDocument();

    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:3001/store_info",
      expect.anything()
    );
  });

  test("calculates the inventory statistics correctly", async () => {
    renderHome();

    await screen.findByText(mockStore.description);

    const stats = screen.getAllByRole("article");

    expect(stats).toHaveLength(4);

    expect(within(stats[0]).getByRole("heading"))
      .toHaveTextContent("3");

    expect(within(stats[1]).getByRole("heading"))
      .toHaveTextContent("53");

    expect(within(stats[2]).getByRole("heading"))
      .toHaveTextContent("3");

    expect(within(stats[3]).getByRole("heading"))
      .toHaveTextContent("KES 712,500");
  });

  test("displays all six product categories", async () => {
    renderHome();

    await screen.findByText(mockStore.description);

    const categories = [
      "Solar Lights",
      "Solar Generators",
      "Solar Panels",
      "Inverters",
      "Solar Batteries",
      "Accessories",
    ];

    categories.forEach((category) => {
      expect(
        screen.getByRole("heading", { name: category })
      ).toBeInTheDocument();
    });
  });

  test("category links open the filtered inventory", async () => {
    const user = userEvent.setup();

    renderHome(<App />);

    await screen.findByText(mockStore.description);

    await user.click(
      screen.getByRole("link", { name: /solar lights/i })
    );

    expect(
      screen.getByRole("heading", { name: "Product Inventory" })
    ).toBeInTheDocument();

    expect(screen.getByLabelText("Category"))
      .toHaveValue("Solar Lights");

    expect(screen.getAllByRole("article")).toHaveLength(1);

    expect(
      screen.getByText("100W Solar Flood Light")
    ).toBeInTheDocument();
  });

  test("displays a fallback when store information fails", async () => {
    fetch.mockImplementationOnce(() =>
      mockResponse(null, false)
    );

    renderHome();

    expect(await screen.findByRole("alert"))
      .toHaveTextContent(
        "Store information is currently unavailable."
      );

    expect(
      screen.getByRole("heading", {
        name: /powering a brighter tomorrow/i,
      })
    ).toBeInTheDocument();
  });
});