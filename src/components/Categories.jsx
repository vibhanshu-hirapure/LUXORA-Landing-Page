import React, { useState } from "react";
import "./Categories.css";

function Categories() {

  const [activeCategory, setActiveCategory] = useState("HOUSE");

  const categories = [
    "COMMERCIAL",
    "HOUSE",
    "ARCHITECTURE"
  ];

  return (
    <section className="categories">

      <div className="category-buttons">

        {categories.map((category) => (

          <button
            key={category}
            className={
              activeCategory === category
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>

        ))}

      </div>

    </section>
  );
}

export default Categories;