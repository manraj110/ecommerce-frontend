import { useState, useEffect } from "react";
import { fetchItems } from "../api/items";
import ProductCard from "../components/ProductCard";

const CATEGORIES = ["All", "Accessories", "Electronics", "Home Goods"];

function HomePage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All"); // State for the filter

  // This effect now re-runs whenever the selectedCategory changes
  useEffect(() => {
    const getItems = async () => {
      try {
        const filters =
          selectedCategory === "All" ? {} : { category: selectedCategory };
        const response = await fetchItems(filters);
        setItems(response.data);
      } catch (err) {
        setError("Failed to fetch items.");
        console.error(err);
      }
    };
    getItems();
  }, [selectedCategory]);

  // Styles
  const filterContainerStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    margin: "2rem 0",
  };
  const buttonStyle = {
    padding: "0.5rem 1rem",
    cursor: "pointer",
    border: "1px solid #ccc",
    borderRadius: "20px",
  };
  const containerStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "2rem",
    justifyContent: "center",
    padding: "2rem",
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Our Products</h1>

      {/* Filter Buttons */}
      <div style={filterContainerStyle}>
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              ...buttonStyle,
              background: selectedCategory === category ? "#007bff" : "#fff",
              color: selectedCategory === category ? "#fff" : "#333",
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      {/* Product Grid */}
      <div style={containerStyle}>
        {items.map((item) => (
          <ProductCard key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
