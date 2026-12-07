import React from "react";
import "./Services.css";

function Services() {

  const services = [
    {
      icon: "🏡",
      title: "Buy Property",
      description:
        "Discover your dream home with our wide range of verified properties."
    },
    {
      icon: "🔑",
      title: "Sell Property",
      description:
        "Get the best value for your property with our expert assistance."
    },
    {
      icon: "🏢",
      title: "Rent Property",
      description:
        "Find comfortable and affordable rental properties in your preferred location."
    },
    {
      icon: "🤝",
      title: "Property Consultation",
      description:
        "Get professional guidance to make smart real estate decisions."
    }
  ];

  return (
    <section className="services-section" id="service">

      <div className="services-heading">

        <span>Our Services</span>

        <h2>
          WE PROVIDE THE BEST
          <br />
          REAL ESTATE SERVICES
        </h2>

        <p>
          From finding your dream home to selling your property,
          Luxora makes every real estate journey simple and easy.
        </p>

      </div>

      <div className="services-container">

        {services.map((service, index) => (

          <div className="service-card" key={index}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <a href="#contact">
              Learn More ↗
            </a>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Services;