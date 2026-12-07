import React, { useState } from "react";
import "./Sell.css";

function Sell() {

  const [formData, setFormData] = useState({
    name: "",
    propertyType: "",
    location: "",
    price: "",
    bedrooms: "",
    phone: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your property details submitted successfully!");

    console.log(formData);

    setFormData({
      name: "",
      propertyType: "",
      location: "",
      price: "",
      bedrooms: "",
      phone: ""
    });
  };

  return (
    <section className="sell-section" id="sell">

      <div className="sell-heading">
        <span>Sell Your Property</span>

        <h2>
          SELL YOUR PROPERTY WITH
          <br />
          LUXORA
        </h2>

        <p>
          Get the best value for your property.
          Connect with genuine buyers and sell with confidence.
        </p>
      </div>

      <div className="sell-container">

        {/* Left Image */}

        <div className="sell-image">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000"
            alt="Luxury Property"
          />

          <div className="image-text">
            <h3>Find the right buyer.</h3>
            <p>Sell your property with confidence.</p>
          </div>
        </div>

        {/* Right Form */}

        <div className="sell-form-container">

          <h3>List Your Property</h3>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Property Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <select
              name="propertyType"
              value={formData.propertyType}
              onChange={handleChange}
              required
            >
              <option value="">Select Property Type</option>
              <option value="House">House</option>
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Commercial">Commercial</option>
            </select>

            <input
              type="text"
              name="location"
              placeholder="Property Location"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="price"
              placeholder="Expected Price (₹)"
              value={formData.price}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="bedrooms"
              placeholder="Number of Bedrooms"
              value={formData.bedrooms}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Contact Number"
              value={formData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />

            <button type="submit">
              Submit Property →
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Sell;