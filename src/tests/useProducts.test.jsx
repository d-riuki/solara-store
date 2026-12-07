import {
  describe,
  test,
  expect,
  vi,
  beforeEach,
} from "vitest";

import {
  renderHook,
  waitFor,
  act,
} from "@testing-library/react";

import useProducts from "../hooks/useProducts";
import { mockProducts, mockResponse } from "./mockData";

const API_URL = "http://localhost:3001/products";

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockProducts,
    })
  );
});

describe("useProducts custom hook", () => {
  test("fetches products when initialized", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.products).toEqual(mockProducts);

    expect(fetch).toHaveBeenCalledWith(
      API_URL,
      expect.objectContaining({
        signal: expect.anything(),
      })
    );
  });

  test("adds a product using a POST request", async () => {
    const newProduct = {
      name: "Solar Camping Lantern",
      category: "Solar Lights",
      description: "Portable solar lighting.",
      price: 2500,
      stock: 15,
      image: "",
    };

    const savedProduct = {
      id: 4,
      ...newProduct,
    };

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    fetch.mockImplementationOnce(() =>
      mockResponse(savedProduct)
    );

    await act(async () => {
      await result.current.addProduct(newProduct);
    });

    expect(fetch).toHaveBeenLastCalledWith(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    });

    expect(result.current.products).toHaveLength(4);
    expect(result.current.products).toContainEqual(savedProduct);
  });

  test("updates a product using a PATCH request", async () => {
    const updatedProduct = {
      ...mockProducts[0],
      price: 5000,
      stock: 30,
    };

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    fetch.mockImplementationOnce(() =>
      mockResponse(updatedProduct)
    );

    await act(async () => {
      await result.current.updateProduct(1, {
        price: 5000,
        stock: 30,
      });
    });

    expect(fetch).toHaveBeenLastCalledWith(`${API_URL}/1`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        price: 5000,
        stock: 30,
      }),
    });

    expect(result.current.products[0]).toEqual(updatedProduct);
  });

  test("removes a product using a DELETE request", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    fetch.mockImplementationOnce(() => mockResponse({}));

    await act(async () => {
      await result.current.deleteProduct(1);
    });

    expect(fetch).toHaveBeenLastCalledWith(`${API_URL}/1`, {
      method: "DELETE",
    });

    expect(result.current.products).toHaveLength(2);

    expect(
      result.current.products.find((product) => product.id === 1)
    ).toBeUndefined();
  });

  test("handles failed GET requests", async () => {
    fetch.mockImplementationOnce(() =>
      mockResponse(null, false)
    );

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error)
      .toBe("Failed to fetch products");
  });

  test("handles failed POST requests", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    fetch.mockImplementationOnce(() =>
      mockResponse(null, false)
    );

    await act(async () => {
      await expect(
        result.current.addProduct({ name: "Test Product" })
      ).rejects.toThrow("Failed to add product");
    });

    expect(result.current.products).toHaveLength(3);
  });

  test("handles failed PATCH requests", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    fetch.mockImplementationOnce(() =>
      mockResponse(null, false)
    );

    await act(async () => {
      await expect(
        result.current.updateProduct(1, { price: 5000 })
      ).rejects.toThrow("Failed to update product");
    });

    expect(result.current.products[0].price).toBe(4500);
  });

  test("handles failed DELETE requests", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    fetch.mockImplementationOnce(() =>
      mockResponse(null, false)
    );

    await act(async () => {
      await expect(
        result.current.deleteProduct(1)
      ).rejects.toThrow("Failed to delete product");
    });

    expect(result.current.products).toHaveLength(3);
  });
});