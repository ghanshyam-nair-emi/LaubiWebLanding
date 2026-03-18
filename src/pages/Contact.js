import { useEffect } from "react";
import { ContactForm } from "../components/Contact/ContactForm";

function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return <ContactForm />;
}

export default Contact;
