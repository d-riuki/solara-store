import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../App";
import ProductProvider from "../context/ProductProvider";
import {
  mockProducts,
  mockStore,
  mockResponse,
} from "./mockData";

function renderApp(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ProductProvider>
        <App />
      </ProductProvider>
    </MemoryRouter>
  );
}

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn((url) => {
      if (url.includes("store_info")) {
        return mockResponse([mockStore]);
      }

      return mockResponse(mockProducts);
    })
  );
});

describe("Application routing", () => {
  test("renders the homepage", async () => {
    renderApp();

    expect(
      await screen.findByRole("heading", {
        name: /powering a brighter tomorrow/i,
      })
    ).toBeInTheDocument();

    await screen.findByText(mockStore.description);
  });

  test("navigates to the products page", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(
      screen.getByRole("link", { name: "Products", exact: true })
    );

    expect(
      screen.getByRole("heading", {
        name: "Product Inventory",
      })
    ).toBeInTheDocument();

    await screen.findByText(mockProducts[0].name);
  });

  test("navigates to the add product page", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(
      screen.getByRole("link", {
        name: "+ Add Product",
        exact: true,
      })
    );

    expect(
      await screen.findByLabelText("Product Name")
    ).toBeInTheDocument();
  });

  test("renders the edit product page", async () => {
    renderApp("/products/1/edit");

    expect(
      await screen.findByDisplayValue(mockProducts[0].name)
    ).toBeInTheDocument();
  });

  test("renders a 404 page for an invalid route", async () => {
    renderApp("/invalid-page");

    expect(
      screen.getByRole("heading", { name: "404" })
    ).toBeInTheDocument();
  });
});