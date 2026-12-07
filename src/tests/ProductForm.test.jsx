import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { mockProducts } from "./mockData";

function renderForm(props = {}) {
  const onSubmit = vi.fn().mockResolvedValue(undefined);

  render(
    <MemoryRouter>
      <ProductForm onSubmit={onSubmit} {...props} />
    </MemoryRouter>
  );

  return onSubmit;
}

async function fillForm(user) {
  await user.type(
    screen.getByLabelText("Product Name"),
    "Solar Camping Lantern"
  );

  await user.selectOptions(
    screen.getByLabelText("Category"),
    "Solar Lights"
  );

  await user.type(
    screen.getByLabelText("Description"),
    "Portable solar-powered lantern."
  );

  await user.type(
    screen.getByLabelText("Price (KES)"),
    "2500"
  );

  await user.type(
    screen.getByLabelText("Stock Quantity"),
    "15"
  );
}

describe("Product form", () => {
  test("renders all product form fields", () => {
    renderForm();

    expect(screen.getByLabelText("Product Name"))
      .toBeInTheDocument();

    expect(screen.getByLabelText("Category"))
      .toBeInTheDocument();

    expect(screen.getByLabelText("Description"))
      .toBeInTheDocument();

    expect(screen.getByLabelText("Price (KES)"))
      .toBeInTheDocument();

    expect(screen.getByLabelText("Stock Quantity"))
      .toBeInTheDocument();

    expect(screen.getByLabelText("Image URL (Optional)"))
      .toBeInTheDocument();
  });

  test("submits a new product with valid data", async () => {
    const user = userEvent.setup();
    const onSubmit = renderForm();

    await fillForm(user);

    await user.click(
      screen.getByRole("button", { name: "Add Product" })
    );

    expect(onSubmit).toHaveBeenCalledWith({
      name: "Solar Camping Lantern",
      category: "Solar Lights",
      description: "Portable solar-powered lantern.",
      price: 2500,
      stock: 15,
      image: "",
    });
  });

  test("does not submit an empty form", async () => {
    const user = userEvent.setup();
    const onSubmit = renderForm();

    await user.click(
      screen.getByRole("button", { name: "Add Product" })
    );

    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("prevents negative product prices", async () => {
    const user = userEvent.setup();
    const onSubmit = renderForm();

    await fillForm(user);

    const priceInput = screen.getByLabelText("Price (KES)");

    await user.clear(priceInput);
    await user.type(priceInput, "-500");

    await user.click(
      screen.getByRole("button", { name: "Add Product" })
    );

    expect(priceInput).toBeInvalid();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("populates fields when editing a product", () => {
    renderForm({
      initialData: mockProducts[0],
      buttonText: "Save Changes",
    });

    expect(screen.getByLabelText("Product Name"))
      .toHaveValue(mockProducts[0].name);

    expect(screen.getByLabelText("Price (KES)"))
      .toHaveValue(4500);

    expect(screen.getByLabelText("Stock Quantity"))
      .toHaveValue(25);

    expect(
      screen.getByRole("button", { name: "Save Changes" })
    ).toBeInTheDocument();
  });

  test("submits updated product information", async () => {
    const user = userEvent.setup();

    const onSubmit = renderForm({
      initialData: mockProducts[0],
      buttonText: "Save Changes",
    });

    const priceInput = screen.getByLabelText("Price (KES)");

    await user.clear(priceInput);
    await user.type(priceInput, "5000");

    await user.click(
      screen.getByRole("button", { name: "Save Changes" })
    );

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: mockProducts[0].name,
        price: 5000,
        stock: 25,
      })
    );
  });

  test("displays an error when submission fails", async () => {
    const user = userEvent.setup();

    renderForm({
      onSubmit: vi.fn().mockRejectedValue(
        new Error("Failed to save product")
      ),
    });

    await fillForm(user);

    await user.click(
      screen.getByRole("button", { name: "Add Product" })
    );

    expect(await screen.findByRole("alert"))
      .toHaveTextContent("Failed to save product");
  });
});