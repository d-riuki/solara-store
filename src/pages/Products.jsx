import { Link } from "react-router-dom";

function Products() {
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
    </section>
  );
}

export default Products;