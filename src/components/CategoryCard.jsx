import { Link } from "react-router-dom";

function CategoryCard({ category }) {
  return (
    <Link
      to={`/products?category=${encodeURIComponent(category.name)}`}
      className="category-card"
    >
      <div className="category-image">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="category-content">
        <h3>{category.name}</h3>
        <p>{category.description}</p>
        <span>View Products →</span>
      </div>
    </Link>
  );
}

export default CategoryCard;