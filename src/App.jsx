import Navbar from "./components/Navbar";
import Hero from "./components/Hero"
import Categories from "./components/Categories";
import About from "./components/About";
import Sell from "./components/sell";
import Services from "./components/Services";
import Blog from "./components/Blog"
import Footer from "./components/Footer";
import FeaturedProperties from "./components/FeaturedProperties";
import WhyChoose from "./components/WhyChoose";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero  />
      <Categories />
      <FeaturedProperties />
      <Sell  />
      <Services  />
      <WhyChoose/>
      <About />
      <Blog   />
      <Footer  />
    </div>
  );
}

export default App;