import { useParams } from "react-router-dom";

function EditProduct() {
  const { id } = useParams();

  return (
    <section className="page-container">
      <h1>Edit Product</h1>
      <p>Update information for product #{id}.</p>
    </section>
  );
}

export default EditProduct;