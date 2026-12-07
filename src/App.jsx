
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Categories from "./components/Categories";
import PopularFoods from "./components/PopularFoods";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";



function App() {
    return (
        <div>
            <Navbar />
            <Hero />
            <About />
            <Categories  />
            <PopularFoods />
            <Testimonials />

            <Footer />

        </div>
    );
}

export default App;