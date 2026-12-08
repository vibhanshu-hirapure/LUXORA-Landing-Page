import React, { useState } from "react";
import { FaArrowRight, FaTimes, FaMapMarkerAlt } from "react-icons/fa";
import "./Categories.css";

const categoryData = {
  COMMERCIAL: [
    {
      id: 1,
      title: "Modern Office Spaces",
      location: "Indore, India",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
      description: "Discover modern office spaces designed for productivity, comfort and professional business environments. Perfect for startups and established companies."
    },
    {
      id: 2,
      title: "Premium Commercial Building",
      location: "Bhopal, India",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
      description: "Explore premium commercial buildings with modern infrastructure, spacious interiors and excellent business opportunities."
    },
    {
      id: 3,
      title: "Luxury Business Space",
      location: "Mumbai, India",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800",
      description: "Experience elegant business spaces with contemporary interiors, professional environments and premium facilities."
    }
  ],

  HOUSE: [
    {
      id: 4,
      title: "Modern Luxury House",
      location: "Indore, India",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      description: "Experience luxury living in a beautifully designed modern house featuring spacious bedrooms, elegant interiors and premium amenities."
    },
    {
      id: 5,
      title: "Beautiful Family Home",
      location: "Bhopal, India",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
      description: "Find your perfect family home with comfortable living spaces, beautiful interiors and a peaceful environment."
    },
    {
      id: 6,
      title: "Premium Modern Villa",
      location: "Delhi, India",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
      description: "Discover premium villas featuring modern architecture, luxurious interiors, spacious rooms and beautiful surroundings."
    }
  ],

  ARCHITECTURE: [
    {
      id: 7,
      title: "Contemporary Architecture",
      location: "Mumbai, India",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
      description: "Explore contemporary architectural designs combining creativity, functionality and modern construction techniques."
    },
    {
      id: 8,
      title: "Minimalist Design",
      location: "Pune, India",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
      description: "Experience minimalist architecture with clean lines, simple layouts, natural lighting and elegant design elements."
    },
    {
      id: 9,
      title: "Luxury Exterior Design",
      location: "Indore, India",
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
      description: "Discover stunning exterior designs featuring premium finishes, beautiful landscapes and impressive architectural details."
    }
  ]
};

function Categories() {

  const [activeCategory, setActiveCategory] = useState("HOUSE");
  const [selectedProperty, setSelectedProperty] = useState(null);

  const categories = [
    "COMMERCIAL",
    "HOUSE",
    "ARCHITECTURE"
  ];

  return (
    <section className="categories">

      <div className="categories-heading">
        <span>EXPLORE OUR COLLECTION</span>
        <h2>Explore Property Categories</h2>
        <p>
          Find the perfect space that matches your lifestyle
          and investment goals.
        </p>
      </div>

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

      <div className="category-grid">

        {categoryData[activeCategory].map((item) => (

          <div className="category-card" key={item.id}>

            <div className="category-image">

              <img src={item.image} alt={item.title} />

              <div className="category-overlay">

                <div>
                  <span>{item.location}</span>
                  <h3>{item.title}</h3>
                </div>

                <button
                  className="category-arrow"
                  onClick={() => setSelectedProperty(item)}
                  aria-label={`View ${item.title} details`}
                >
                  <FaArrowRight />
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* Property Details Modal */}

      {selectedProperty && (

        <div
          className="category-modal-overlay"
          onClick={() => setSelectedProperty(null)}
        >

          <div
            className="category-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProperty.title}
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="category-modal-close"
              onClick={() => setSelectedProperty(null)}
              aria-label="Close modal"
            >
              <FaTimes />
            </button>

            <img
              src={selectedProperty.image}
              alt={selectedProperty.title}
            />

            <div className="category-modal-content">

              <span>
                <FaMapMarkerAlt /> {selectedProperty.location}
              </span>

              <h2>{selectedProperty.title}</h2>

              <p>{selectedProperty.description}</p>

              <button
                onClick={() => setSelectedProperty(null)}
              >
                Close Details
              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

export default Categories;