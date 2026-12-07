import { useState, useId } from "react";
import { Link } from "react-router-dom";

const categories = [
  "Solar Lights",
  "Solar Generators",
  "Solar Panels",
  "Inverters",
  "Solar Batteries",
  "Accessories",
];

function ProductForm({
  initialData = {},
  onSubmit,
  buttonText = "Add Product",
}) {
  const formId = useId();

  const [formData, setFormData] = useState({
    name: initialData.name ?? "",
    category: initialData.category ?? "",
    description: initialData.description ?? "",
    price: initialData.price ?? "",
    stock: initialData.stock ?? "",
    image: initialData.image ?? "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.description.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (
      formData.price === "" ||
      formData.stock === "" ||
      Number(formData.price) < 0 ||
      Number(formData.stock) < 0 ||
      !Number.isInteger(Number(formData.stock))
    ) {
      setError("Please enter a valid price and stock quantity.");
      return;
    }

    setSubmitting(true);

    try {
      await onSubmit({
        ...formData,
        name: formData.name.trim(),
        description: formData.description.trim(),
        image: formData.image.trim(),
        price: Number(formData.price),
        stock: Number(formData.stock),
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      <div className="form-field">
        <label htmlFor={`${formId}-name`}>
          Product Name
        </label>
        <input
          id={`${formId}-name`}
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. 100W Solar Flood Light"
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor={`${formId}-category`}>
          Category
        </label>
        <select
          id={`${formId}-category`}
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select a category</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor={`${formId}-description`}>
          Description
        </label>
        <textarea
          id={`${formId}-description`}
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter a product description"
          rows="5"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor={`${formId}-price`}>
            Price (KES)
          </label>
          <input
            id={`${formId}-price`}
            type="number"
            name="price"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-stock`}>
            Stock Quantity
          </label>
          <input
            id={`${formId}-stock`}
            type="number"
            name="stock"
            min="0"
            step="1"
            value={formData.stock}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor={`${formId}-image`}>
          Image URL (Optional)
        </label>
        <input
          id={`${formId}-image`}
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Enter image URL or local image path"
        />
      </div>

      <div className="form-actions">
        <Link to="/products" className="cancel-button">
          Cancel
        </Link>

        <button
          type="submit"
          className="button"
          disabled={submitting}
        >
          {submitting ? "Saving..." : buttonText}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;