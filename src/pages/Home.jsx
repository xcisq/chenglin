import Hero from "../components/Hero";
import News from "../components/News";
import Education from "../components/Education";
import Internship from "../components/Internship";
import Publications from "../components/Publications";
import SelectedAwards from "../components/SelectedAwards";
import More from "../components/More";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <>
            <main id="main-content" tabIndex={-1}>
                <Hero />
                <News />
                <Publications />
                <Internship />
                <Education />
                <SelectedAwards />
                <More />
            </main>
            <Footer />
        </>
    );
}
