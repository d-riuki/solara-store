import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import ProductContext from "../context/ProductContext";

function ProductCard({ product }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const { deleteProduct } = useContext(ProductContext);

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${product.name}?`
    );

    if (!confirmed) return;

    setDeleting(true);
    setError("");

    try {
      await deleteProduct(product.id);
    } catch (error) {
      setError(error.message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <article className="product-card">
      <div className="product-image">
        {product.image && !imageFailed ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="image-placeholder">
            SOLARA.
          </div>
        )}
      </div>

      <div className="product-content">
        <span className="product-category">
          {product.category}
        </span>

        <h2>{product.name}</h2>

        <p className="product-description">
          {product.description}
        </p>

        <p className="product-price">
          KES {Number(product.price).toLocaleString("en-KE")}
        </p>

        <span
          className={
            product.stock > 0
              ? "stock in-stock"
              : "stock out-of-stock"
          }
        >
          {product.stock > 0
            ? `${product.stock} in stock`
            : "Out of stock"}
        </span>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <div className="product-actions">
          <Link
            to={`/products/${product.id}/edit`}
            className="edit-button"
          >
            Edit Product
          </Link>

          <button
            type="button"
            className="delete-button"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;