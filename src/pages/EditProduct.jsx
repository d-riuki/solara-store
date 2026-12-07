import { useContext } from "react";
import {
  useParams,
  useNavigate,
  Link,
} from "react-router-dom";
import ProductContext from "../context/ProductContext";
import ProductForm from "../components/ProductForm";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { products, updateProduct, loading, error } =
    useContext(ProductContext);

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  async function handleUpdateProduct(changes) {
    await updateProduct(id, changes);
    navigate("/products");
  }

  if (loading) {
    return (
      <section className="page-container">
        <p>Loading product...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page-container">
        <p className="error-message" role="alert">
          {error}
        </p>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="page-container not-found">
        <h2>Product not found</h2>
        <p>This product may have been removed.</p>

        <Link to="/products" className="button">
          Back to Products
        </Link>
      </section>
    );
  }

  return (
    <section className="page-container form-page">
      <div className="page-heading">
        <div>
          <h1>Edit Product</h1>
          <p>Update information for {product.name}.</p>
        </div>
      </div>

      <ProductForm
        key={product.id}
        initialData={product}
        onSubmit={handleUpdateProduct}
        buttonText="Save Changes"
      />
    </section>
  );
}

export default EditProduct;