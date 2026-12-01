import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Destinations from "./components/Destinations.jsx";
import Experiences from "./components/Experiences.jsx";
import SignatureExperience from "./components/SignatureExperience.jsx";
import PlanningProcess from "./components/PlanningProcess.jsx";
import DiasporaSection from "./components/DiasporaSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import TripInquiryForm from "./components/TripInquiryForm.jsx";
import ContactCTA from "./components/ContactCTA.jsx";
import Gallery from "./components/Gallery.jsx";
import Moments from "./components/Moments.jsx";
import HostSection from "./components/HostSection.jsx";
import HeritageSection from "./components/HeritageSection.jsx";
import { LightboxProvider } from "./components/Lightbox.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
export default function App() {
  return (
    <LightboxProvider>
      <Navbar />
      <main>
        <Hero /><Destinations /><Experiences /><Gallery /><SignatureExperience /><PlanningProcess /><Moments /><HeritageSection />
        <DiasporaSection /><AboutSection /><HostSection /><TripInquiryForm /><ContactCTA />
      </main>
      <Footer />
      <WhatsAppButton className="fab" aria-label="Chat with Le Boss Tours on WhatsApp">WhatsApp</WhatsAppButton>
    </LightboxProvider>
  );
}
