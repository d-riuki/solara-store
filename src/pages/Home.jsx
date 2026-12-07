import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">
          CLEAN ENERGY. BETTER LIVING.
        </span>

        <h1>Powering a brighter tomorrow.</h1>

        <p>
          Reliable solar energy solutions for homes,
          businesses and everyday life.
        </p>

        <Link to="/products" className="button">
          Explore Products
        </Link>
      </div>
    </section>
  );
}

export default Home;