import { Link } from "react-router-dom";
import useStoreInfo from "../hooks/useStoreInfo";
import InventoryStats from "../components/InventoryStats";
import CategoryCard from "../components/CategoryCard";
import "../styles/home.css";

const categories = [
  {
    name: "Solar Lights",
    description: "Efficient lighting for indoor and outdoor spaces.",
    image: "/images/solar-flood-light.webp",
  },
  {
    name: "Solar Generators",
    description: "Reliable portable and backup power solutions.",
    image: "/images/portable-power-station.webp",
  },
  {
    name: "Solar Panels",
    description: "Harness the power of renewable energy.",
    image: "/images/550w-solar-panel.webp",
  },
  {
    name: "Inverters",
    description: "Efficient power conversion for solar systems.",
    image: "/images/hybrid-inverter.webp",
  },
  {
    name: "Solar Batteries",
    description: "Dependable energy storage solutions.",
    image: "/images/lithium-battery.webp",
  },
  {
    name: "Accessories",
    description: "Essential equipment for solar installations.",
    image: "/images/charge-controller.webp",
  },
];

function Home() {
  const { store, loading, error } = useStoreInfo();

  return (
    <>
      <section className="hero">
        <div className="hero-layout">
          <div className="hero-content">
            <span className="eyebrow">
              CLEAN ENERGY. BETTER LIVING.
            </span>

            <h1>
              {store?.tagline || "Powering a brighter tomorrow"}
              .
            </h1>

            <p>
              {store?.description ||
                "Reliable solar energy solutions for homes and businesses."}
            </p>

            <div className="hero-actions">
              <Link to="/products" className="button">
                Explore Products
              </Link>

              <Link
                to="/products/new"
                className="secondary-button"
              >
                Manage Inventory
              </Link>
            </div>

            {loading && <p>Loading store information...</p>}

            {error && (
              <p role="alert">
                Store information is currently unavailable.
              </p>
            )}
          </div>

          <div className="hero-image">
            <img
              src="/images/solar-hero.webp"
              alt="Solar panels providing renewable energy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <span className="eyebrow">ADMINISTRATION</span>
          <h2>Inventory Overview</h2>
          <p>A quick look at your current product inventory.</p>
        </div>

        <InventoryStats />
      </section>

      <section className="category-section">
        <div className="home-section">
          <div className="section-heading">
            <span className="eyebrow">OUR PRODUCTS</span>
            <h2>Explore Our Categories</h2>
            <p>
              Solar energy solutions for different power needs.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.name}
                category={category}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-cta">
          <div>
            <h2>Manage your inventory with ease.</h2>
            <p>
              Add new products, update prices and manage stock
              from one place.
            </p>
          </div>

          <Link to="/products" className="button">
            View Inventory
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;