// import React, { useState } from "react";
// import {
//   FaHeart,
//   FaBed,
//   FaBath,
//   FaRulerCombined,
//   FaArrowRight
// } from "react-icons/fa";

// import "./FeaturedProperties.css";

// const properties = [
//   {
//     id: 1,
//     title: "Modern Luxury Villa",
//     location: "Indore, Madhya Pradesh",
//     price: "₹1.25 Crore",
//     beds: 4,
//     baths: 3,
//     area: "2400 Sq.ft.",
//     image:
//       "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
//     featured: true
//   },
//   {
//     id: 2,
//     title: "Premium Apartment",
//     location: "Bhopal, Madhya Pradesh",
//     price: "₹75 Lakh",
//     beds: 3,
//     baths: 2,
//     area: "1500 Sq.ft.",
//     image:
//       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
//     featured: false
//   },
//   {
//     id: 3,
//     title: "Luxury Family House",
//     location: "Delhi, India",
//     price: "₹95 Lakh",
//     beds: 3,
//     baths: 3,
//     area: "1800 Sq.ft.",
//     image:
//       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
//     featured: false
//   }
// ];

// function FeaturedProperties() {

//   const [favorites, setFavorites] = useState([]);

//   const toggleFavorite = (id) => {
//     setFavorites((prev) =>
//       prev.includes(id)
//         ? prev.filter((item) => item !== id)
//         : [...prev, id]
//     );
//   };

//   return (
//     <section className="featured-section">

//       <div className="featured-heading">
//         <span>EXPLORE PROPERTIES</span>

//         <h2>Featured Properties</h2>

//         <p>
//           Discover handpicked properties designed for
//           comfortable and luxurious living.
//         </p>
//       </div>

//       <div className="properties-container">

//         {properties.map((property) => (

//           <div className="property-card" key={property.id}>

//             <div className="property-image">

//               <img src={property.image} alt={property.title} />

//               {property.featured && (
//                 <span className="featured-badge">
//                   Featured
//                 </span>
//               )}

//               <button
//                 className={`wishlist-btn ${
//                   favorites.includes(property.id) ? "active" : ""
//                 }`}
//                 onClick={() => toggleFavorite(property.id)}
//                 aria-label="Add to wishlist"
//               >
//                 <FaHeart />
//               </button>

//             </div>

//             <div className="property-content">

//               <span className="property-location">
//                 {property.location}
//               </span>

//               <h3>{property.title}</h3>

//               <h4>{property.price}</h4>

//               <div className="property-details">

//                 <span>
//                   <FaBed /> {property.beds} Beds
//                 </span>

//                 <span>
//                   <FaBath /> {property.baths} Baths
//                 </span>

//                 <span>
//                   <FaRulerCombined /> {property.area}
//                 </span>

//               </div>

//               <button className="property-btn">
//                 View Details <FaArrowRight />
//               </button>

//             </div>

//           </div>

//         ))}

//       </div>

//     </section>
//   );
// }

// export default FeaturedProperties;

import React, { useState } from "react";
import {
  FaHeart,
  FaBed,
  FaBath,
  FaRulerCombined,
  FaArrowRight,
  FaTimes,
  FaMapMarkerAlt
} from "react-icons/fa";

import "./FeaturedProperties.css";

const properties = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    location: "Indore, Madhya Pradesh",
    price: "₹1.25 Crore",
    beds: 4,
    baths: 3,
    area: "2400 Sq.ft.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    featured: true,
    description: "Experience luxury living in this beautifully designed modern villa. Featuring spacious bedrooms, premium interiors, a modern kitchen and elegant architecture."
  },
  {
    id: 2,
    title: "Premium Apartment",
    location: "Bhopal, Madhya Pradesh",
    price: "₹75 Lakh",
    beds: 3,
    baths: 2,
    area: "1500 Sq.ft.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    featured: false,
    description: "A premium apartment offering comfortable living spaces, modern interiors and excellent connectivity to important locations."
  },
  {
    id: 3,
    title: "Luxury Family House",
    location: "Delhi, India",
    price: "₹95 Lakh",
    beds: 3,
    baths: 3,
    area: "1800 Sq.ft.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
    featured: false,
    description: "A beautiful family home with spacious rooms, stylish interiors and a comfortable environment for modern family living."
  }
];

function FeaturedProperties() {

  const [favorites, setFavorites] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="featured-section">

      <div className="featured-heading">
        <span>EXPLORE PROPERTIES</span>
        <h2>Featured Properties</h2>
        <p>
          Discover handpicked properties designed for
          comfortable and luxurious living.
        </p>
      </div>

      <div className="properties-container">

        {properties.map((property) => (

          <div className="property-card" key={property.id}>

            <div className="property-image">

              <img src={property.image} alt={property.title} />

              {property.featured && (
                <span className="featured-badge">Featured</span>
              )}

              <button
                className={`wishlist-btn ${
                  favorites.includes(property.id) ? "active" : ""
                }`}
                onClick={() => toggleFavorite(property.id)}
                aria-label={
                  favorites.includes(property.id)
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
                aria-pressed={favorites.includes(property.id)}
              >
                <FaHeart />
              </button>

            </div>

            <div className="property-content">

              <span className="property-location">
                {property.location}
              </span>

              <h3>{property.title}</h3>

              <h4>{property.price}</h4>

              <div className="property-details">

                <span><FaBed /> {property.beds} Beds</span>
                <span><FaBath /> {property.baths} Baths</span>
                <span><FaRulerCombined /> {property.area}</span>

              </div>

              <button
                className="property-btn"
                onClick={() => setSelectedProperty(property)}
              >
                View Details <FaArrowRight />
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Property Details Modal */}

      {selectedProperty && (

        <div
          className="property-modal-overlay"
          onClick={() => setSelectedProperty(null)}
        >

          <div
            className="property-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProperty.title}
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setSelectedProperty(null)}
              aria-label="Close details"
            >
              <FaTimes />
            </button>

            <img
              src={selectedProperty.image}
              alt={selectedProperty.title}
              className="modal-image"
            />

            <div className="modal-content">

              <span className="modal-location">
                <FaMapMarkerAlt /> {selectedProperty.location}
              </span>

              <h2>{selectedProperty.title}</h2>

              <h3>{selectedProperty.price}</h3>

              <div className="modal-details">
                <span><FaBed /> {selectedProperty.beds} Bedrooms</span>
                <span><FaBath /> {selectedProperty.baths} Bathrooms</span>
                <span><FaRulerCombined /> {selectedProperty.area}</span>
              </div>

              <h4>Property Description</h4>

              <p>{selectedProperty.description}</p>

              <button
                className="modal-action-btn"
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

export default FeaturedProperties;