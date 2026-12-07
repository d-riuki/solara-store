import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import ProductContext from "../context/ProductContext";
import ProductForm from "../components/ProductForm";

function AddProduct() {
  const { addProduct, loading, error } =
    useContext(ProductContext);

  const navigate = useNavigate();

  async function handleAddProduct(product) {
    await addProduct(product);
    navigate("/products");
  }

  return (
    <section className="page-container form-page">
      <div className="page-heading">
        <div>
          <h1>Add Product</h1>
          <p>Add a new solar product to your inventory.</p>
        </div>
      </div>

      {loading ? (
        <p className="status-message">Loading...</p>
      ) : error ? (
        <p className="error-message" role="alert">
          {error}
        </p>
      ) : (
        <ProductForm
          onSubmit={handleAddProduct}
          buttonText="Add Product"
        />
      )}
    </section>
  );
}

export default AddProduct;