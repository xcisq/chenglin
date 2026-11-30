import Hero from "../components/Hero";
import About from "../components/About";
import Education from "../components/Education";
import EnglishProficiency from "../components/EnglishProficiency";
import News from "../components/News";
import Publications from "../components/Publications";
import Internship from "../components/Internship";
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
                    <About />
                    <Education />
                    <EnglishProficiency />
                    <News />
                    <Publications />
                    <Internship />
                    <SelectedAwards />
                    <More />
                </div>
                <Footer />
            </main>
        </div>
    );
}
