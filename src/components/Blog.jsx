import React from "react";
import "./Blog.css";

const blogData = [
  {
    id: 1,
    date: "December 01, 2026",
    category: "Real Estate",
    title: "How to Find Your Dream Home",
    description:
      "Discover the important things to consider before choosing your perfect home.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
  },
  {
    id: 2,
    date: "November 25, 2026",
    category: "Investment",
    title: "Real Estate Investment Tips",
    description:
      "Learn how to make smart property investments and build long-term wealth.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
  },
  {
    id: 3,
    date: "November 18, 2026",
    category: "Lifestyle",
    title: "Modern Living Spaces",
    description:
      "Explore modern architecture and beautiful spaces for comfortable living.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
  },
];

function Blog() {
  return (
    <section className="blog-section">

      <div className="blog-heading">
        <span>OUR BLOG</span>
        <h2>Latest News & Insights</h2>
        <p>
          Explore the latest real estate trends, property tips
          and ideas for modern living.
        </p>
      </div>

      <div className="blog-container">

        {blogData.map((blog) => (
          <div className="blog-card" key={blog.id}>

            <div className="blog-image">
              <img src={blog.image} alt={blog.title} />
            </div>

            <div className="blog-content">

              <div className="blog-meta">
                <span>{blog.category}</span>
                <span>{blog.date}</span>
              </div>

              <h3>{blog.title}</h3>

              <p>{blog.description}</p>

              <a href="#contact" className="blog-btn">
                Read More →
              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Blog;