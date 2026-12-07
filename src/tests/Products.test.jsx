import { describe, test, expect, vi } from "vitest";
import {
  render,
  screen,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Products from "../pages/Products";
import ProductContext from "../context/ProductContext";
import { mockProducts } from "./mockData";

function renderProducts(overrides = {}) {
  const contextValue = {
    products: mockProducts,
    loading: false,
    error: null,
    deleteProduct: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };

  render(
    <MemoryRouter>
      <ProductContext.Provider value={contextValue}>
        <Products />
      </ProductContext.Provider>
    </MemoryRouter>
  );

  return contextValue;
}

describe("Product inventory", () => {
  test("displays all products", () => {
    renderProducts();

    expect(screen.getAllByRole("article")).toHaveLength(3);

    expect(
      screen.getByText("100W Solar Flood Light")
    ).toBeInTheDocument();
  });

  test("filters products using the search input", async () => {
    const user = userEvent.setup();
    renderProducts();

    await user.type(
      screen.getByLabelText("Search Products"),
      "flood"
    );

    expect(screen.getAllByRole("article")).toHaveLength(1);

    expect(
      screen.getByText("100W Solar Flood Light")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("500Wh Portable Power Station")
    ).not.toBeInTheDocument();
  });

  test("search is case insensitive", async () => {
    const user = userEvent.setup();
    renderProducts();

    await user.type(
      screen.getByLabelText("Search Products"),
      "MONOCRYSTALLINE"
    );

    expect(screen.getAllByRole("article")).toHaveLength(1);
  });

  test("filters products by category", async () => {
    const user = userEvent.setup();
    renderProducts();

    await user.selectOptions(
      screen.getByLabelText("Category"),
      "Solar Generators"
    );

    expect(screen.getAllByRole("article")).toHaveLength(1);

    expect(
      screen.getByText("500Wh Portable Power Station")
    ).toBeInTheDocument();
  });

  test("displays a message when no products match", async () => {
    const user = userEvent.setup();
    renderProducts();

    await user.type(
      screen.getByLabelText("Search Products"),
      "laptop"
    );

    expect(
      screen.getByText("No products found")
    ).toBeInTheDocument();
  });

  test("clears search and category filters", async () => {
    const user = userEvent.setup();
    renderProducts();

    await user.type(
      screen.getByLabelText("Search Products"),
      "flood"
    );

    await user.click(
      screen.getByRole("button", { name: "Clear Filters" })
    );

    expect(screen.getAllByRole("article")).toHaveLength(3);

    expect(
      screen.getByLabelText("Search Products")
    ).toHaveValue("");

    expect(
      screen.getByLabelText("Category")
    ).toHaveValue("All");

    expect(
      screen.getByLabelText("Search Products")
    ).toHaveFocus();
  });

  test("displays the loading state", () => {
    renderProducts({ loading: true });

    expect(
      screen.getByText("Loading products...")
    ).toBeInTheDocument();
  });

  test("displays an API error", () => {
    renderProducts({ error: "Failed to fetch products" });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Failed to fetch products"
    );
  });

  test("calls deleteProduct when deletion is confirmed", async () => {
    const user = userEvent.setup();

    vi.spyOn(window, "confirm").mockReturnValue(true);

    const { deleteProduct } = renderProducts();

    const firstCard = screen.getAllByRole("article")[0];

    await user.click(
      within(firstCard).getByRole("button", {
        name: "Delete",
      })
    );

    expect(deleteProduct).toHaveBeenCalledWith(1);
  });

  test("does not delete when confirmation is cancelled", async () => {
    const user = userEvent.setup();

    vi.spyOn(window, "confirm").mockReturnValue(false);

    const { deleteProduct } = renderProducts();

    const firstCard = screen.getAllByRole("article")[0];

    await user.click(
      within(firstCard).getByRole("button", {
        name: "Delete",
      })
    );

    expect(deleteProduct).not.toHaveBeenCalled();
  });
});