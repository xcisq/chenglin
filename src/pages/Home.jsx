import Hero from "../components/Hero";
import Education from "../components/Education";
import About from "../components/About";
import Internship from "../components/Internship";
import Publications from "../components/Publications";
import SelectedAwards from "../components/SelectedAwards";
import More from "../components/More";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <div className="main-layout" id="top">
            <aside className="left-hero" aria-label="个人资料">
                <Hero />
            </aside>
            <main className="right-content">
                <div className="content-inner">
                    <Education />
                    <About />
                    <Internship />
                    <Publications />
                    <SelectedAwards />
                    <More />
                </div>
                <Footer />
            </main>
        </div>
    );
}
