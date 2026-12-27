import PromiseSection from "../components/PromiseSection";
import Header, { Brand } from "../components/Header";
import Hero from "../components/Hero";
import SiteContent from "../components/SiteContent";
import SocialLinks from "../components/SocialLinks";
import { ArrowUp } from "lucide-react";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <PromiseSection />
        <SiteContent />
      </main>
      <footer>
        <div className="container footer-inner">
          <Brand />
          <span>
            © {new Date().getUTCFullYear()} Mchengeti Security Services
          </span>
          <SocialLinks />
          <a href="#overview">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </>
  );
}
