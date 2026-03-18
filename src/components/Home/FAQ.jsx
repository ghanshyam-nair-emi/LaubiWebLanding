import { FAQCard } from "./FAQCard";

export function FAQ() {
  const questions = [
    {
      q: "What is LAUBI?",
      a: "LAUBI is a Bangalore-based company that provides smart intercom and visitor management solutions for residential apartments, gated communities, and commercial spaces. Our technology replaces outdated intercom systems with a modern, app-based platform that makes communication between residents, security, and visitors seamless.",
    },
    {
      q: "How does the LAUBI intercom system work?",
      a: "LAUBI uses a combination of hardware installed at entry points and a mobile app for residents. When a visitor arrives, the security guard or the device notifies the resident via the app. Residents can then approve or deny entry with a single tap, communicate with the visitor through video or audio call, and even generate pre-approved access codes for expected guests.",
    },
    {
      q: "Is LAUBI compatible with existing intercom setups?",
      a: "Yes! LAUBI is designed to integrate with most existing intercom and gate infrastructure. Our team handles the installation and ensures a smooth transition from your legacy system. In cases where hardware upgrades are needed, we provide cost-effective solutions tailored to your building or community.",
    },
    {
      q: "What are the key features of LAUBI?",
      a: "LAUBI offers video and audio calling with visitors, one-tap entry approval, pre-approved guest access, delivery management, real-time visitor logs, community announcements, SOS alerts, and integration with smart locks and gate barriers. Everything is managed through a single, easy-to-use mobile app available on both Android and iOS.",
    },
    {
      q: "Is my data secure with LAUBI?",
      a: "Absolutely. Security and privacy are at the core of LAUBI. All communication is end-to-end encrypted, visitor data is stored securely on cloud servers with strict access controls, and we comply with Indian data protection regulations. Residents have full control over their data and notification preferences.",
    },
    {
      q: "Which areas in Bangalore does LAUBI currently serve?",
      a: "LAUBI currently serves residential communities and commercial complexes across major areas in Bangalore including Whitefield, Sarjapur Road, Electronic City, HSR Layout, Koramangala, and Indiranagar. We are actively expanding to other cities across India. Contact us to check availability in your area.",
    },
    {
      q: "How can I get LAUBI for my apartment or community?",
      a: "Getting started is easy! Reach out to us through our website or contact our sales team. We will schedule a site visit, assess your requirements, and provide a customized proposal. Installation is typically completed within a few days, and our support team is available to assist with onboarding residents.",
    },
  ];

  return (
    <div>
        <div className="lg:pb-32 pb-12 text-center" id="faq" style={{ backgroundColor: "#078556" }}>
        <h1 className="pt-16 lg:pb-12 pb-8 text-black  lg:text-6xl text-4xl font-bold">
          Frequently Asked Questions
        </h1>

        <div className="lg:w-8/12 w-11/12  mx-auto pb-12">
          {questions?.map((question) => {
            return <FAQCard question={question.q} answer={question.a} />;
          })}
        </div>

        <span className="pt-12 text-lg">
          Have more questions? Contact{" "}
          <a
            className="border-b-2 border-black hover:border-primary"
            href="mailto:helpatlaubi@outlook.com"
          >
            helpatlaubi@outlook.com
          </a>
        </span>
      </div>
    </div>
  );
}