import AnnouncementBar from "../components/AnnouncementBar";
import Header, { Brand } from "../components/Header";
import Hero from "../components/Hero";
import SiteContent from "../components/SiteContent";
import { ArrowUp } from "lucide-react";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main id="main">
        <Hero />
        <SiteContent />
      </main>
      <footer>
        <div className="container footer-inner">
          <Brand />
          <span>
            © {new Date().getUTCFullYear()} Mchengeti Security Services
          </span>
          <a href="#overview">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </>
  );
}
