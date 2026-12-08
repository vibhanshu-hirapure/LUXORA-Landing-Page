import React from "react";
import {
  FaHome,
  FaUserTie,
  FaTag,
  FaHeadset
} from "react-icons/fa";

import "./WhyChoose.css";

const features = [
  {
    id: 1,
    icon: <FaHome />,
    title: "Verified Properties",
    description:
      "Explore carefully verified properties that meet our quality and reliability standards."
  },
  {
    id: 2,
    icon: <FaUserTie />,
    title: "Expert Guidance",
    description:
      "Our experienced real estate professionals help you make confident property decisions."
  },
  {
    id: 3,
    icon: <FaTag />,
    title: "Best Price Guarantee",
    description:
      "Discover competitive property prices with transparent deals and no hidden surprises."
  },
  {
    id: 4,
    icon: <FaHeadset />,
    title: "24/7 Support",
    description:
      "Get reliable assistance and support whenever you need help with your property journey."
  }
];

function WhyChoose() {
  return (
    <section className="why-section">

      <div className="why-heading">
        <span>WHY CHOOSE US</span>

        <h2>
          Why Choose <strong>LUXORA?</strong>
        </h2>

        <p>
          We make finding your dream property simple,
          secure and comfortable with trusted services.
        </p>
      </div>

      <div className="why-container">

        {features.map((feature) => (

          <div className="why-card" key={feature.id}>

            <div className="why-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

            <div className="why-card-line"></div>

          </div>

        ))}

      </div>

      <div className="why-bottom">
        <h3>Your Dream Home Is Just One Step Away.</h3>

        <p>
          Let LUXORA help you find a place you'll love
          to call home.
        </p>

      </div>

    </section>
  );
}

export default WhyChoose;