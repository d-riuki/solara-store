import { useContext, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductContext from "../context/ProductContext";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";

function Products() {
  const { products, loading, error } =
    useContext(ProductContext);

  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

const category = searchParams.get("category") || "All";

function setCategory(value) {
  if (value === "All") {
    setSearchParams({});
  } else {
    setSearchParams({ category: value });
  }
}

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ].sort();

  // Filter products by search term and selected category
  const filteredProducts = products.filter((product) => {
    const searchTerm = search.trim().toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="page-container">
      <div className="page-heading">
        <div>
          <h1>Product Inventory</h1>
          <p>View and manage your solar products.</p>
        </div>

        <Link to="/products/new" className="button">
          + Add Product
        </Link>
      </div>

      {loading ? (
        <p className="status-message">
          Loading products...
        </p>
      ) : error ? (
        <p className="error-message" role="alert">
          {error}
        </p>
      ) : (
        <>
          <SearchBar
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            categories={categories}
          />

          <p className="product-count" aria-live="polite">
            Showing {filteredProducts.length} of{" "}
            {products.length} products
          </p>

          <ProductList products={filteredProducts} />
        </>
      )}
    </section>
  );
}

export default Products;