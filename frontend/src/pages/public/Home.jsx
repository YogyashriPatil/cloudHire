import Navbar from "../../components/common/Navbar";
import Hero from "../../components/home/Hero";
import Features from "../../components/home/Features";
import RecruiterSection from "../../components/home/RecruiterSection";
import Footer from "../../components/common/Footer";

const Home = () => {
    return (
        <>
            <Navbar />

            <main>
                <Hero />
                <Features />
                <RecruiterSection />
            </main>

            <Footer />
        </>
    );
};

export default Home;