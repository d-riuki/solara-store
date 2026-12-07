import { useContext } from "react";
import ProductContext from "../context/ProductContext";

function InventoryStats() {
  const { products, loading, error } =
    useContext(ProductContext);

  if (loading) {
    return <p>Loading inventory statistics...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock),
    0
  );

  const totalCategories = new Set(
    products.map((product) => product.category)
  ).size;

  const totalValue = products.reduce(
    (total, product) =>
      total + Number(product.price) * Number(product.stock),
    0
  );

  return (
    <div className="stats-grid">
      <article className="stat-card">
        <span>Total Products</span>
        <h3>{totalProducts}</h3>
        <p>Products in inventory</p>
      </article>

      <article className="stat-card">
        <span>Units in Stock</span>
        <h3>{totalStock}</h3>
        <p>Available inventory</p>
      </article>

      <article className="stat-card">
        <span>Categories</span>
        <h3>{totalCategories}</h3>
        <p>Product categories</p>
      </article>

      <article className="stat-card">
        <span>Inventory Value</span>
        <h3>KES {totalValue.toLocaleString("en-KE")}</h3>
        <p>Total stock value</p>
      </article>
    </div>
  );
}

export default InventoryStats;