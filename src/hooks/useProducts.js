import { useState, useEffect } from "react";
import { request } from "../api";

const API_URL = "/products";

function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products when the application loads
  useEffect(() => {
    const controller = new AbortController();

    request(API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setError(error.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  // Add a new product
  async function addProduct(product) {
    const response = await request(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });

    if (!response.ok) {
      throw new Error("Failed to add product");
    }

    const newProduct = await response.json();

    setProducts((currentProducts) => [
      ...currentProducts,
      newProduct,
    ]);

    return newProduct;
  }

  // Update an existing product
  async function updateProduct(id, changes) {
    const response = await request(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(changes),
    });

    if (!response.ok) {
      throw new Error("Failed to update product");
    }

    const updatedProduct = await response.json();

    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        String(product.id) === String(id)
          ? updatedProduct
          : product
      )
    );

    return updatedProduct;
  }

  // Delete a product
  async function deleteProduct(id) {
    const response = await request(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete product");
    }

    setProducts((currentProducts) =>
      currentProducts.filter(
        (product) => String(product.id) !== String(id)
      )
    );
  }

  return {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}

export default useProducts;