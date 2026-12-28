import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import JobListings from "../seeker/Jobs";

const Jobs = () => {

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50 px-6 py-12">

                <div className="mx-auto max-w-7xl">

                    <JobListings />

                </div>

            </main>

            <Footer />
        </>
    );
};

export default Jobs;