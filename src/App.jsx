import {
  Header,
  Hero,
  Services,
  Results,
  Story,
  Brands,
  Location,
  Instagram,
  Footer,
} from "./components/Sections.jsx";
import { ContactForm } from "./components/ContactForm.jsx";
import { WhatsAppWidget } from "./components/WhatsAppWidget.jsx";

export default function App() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Services />
        <Results />
        <Story />
        <Brands />
        <Location />
        <Instagram />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  );
}
