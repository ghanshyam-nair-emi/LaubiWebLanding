import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import intercomHero from "../../images/intercom_transparent.png";
import mobileHandHero from "../../images/mobilehand_transparent.png";
import securityHero from "../../images/security_transparent.png";
import clouds from "../../images/clouds.png";

export function Jumbotron() {
  const heroes = [
    {
      heading: "Open the Door Without Opening the Door",
      description:
        "With Laubi, your smartphone becomes your front door. See, speak, and unlock from anywhere in the world with no buzzers, no wires, and no limits.",
      image: intercomHero,
      imageAlt: "Laubi smart intercom device",
    },
    {
      heading: "Visitor Access That Lives on Your Phone",
      description:
        "Manage guests, deliveries, and daily entry requests from one simple mobile experience. Residents get instant notifications and can respond in seconds from anywhere.",
      image: mobileHandHero,
      imageAlt: "Mobile app used for Laubi visitor access",
    },
    {
      heading: "Built for Safer Communities in Bangalore",
      description:
        "Give residents, guards, and managers a faster and more secure way to coordinate access. Laubi helps apartments and gated communities stay connected at every entrance.",
      image: securityHero,
      imageAlt: "Security-focused Laubi intercom illustration",
    },
  ];

  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  useEffect(() => {
    const rotation = window.setInterval(() => {
      setActiveHeroIndex((currentIndex) => (currentIndex + 1) % heroes.length);
    }, 4500);

    return () => window.clearInterval(rotation);
  }, [heroes.length]);

  const activeHero = heroes[activeHeroIndex];

  return (
    <main className="bg-primary relative">
      <div className="grid grid-cols-5 lg:w-10/12 w-11/12 mx-auto lg:pb-96 pb-40">
        <div
          className="lg:col-span-2 col-span-5 lg:text-left text-center lg:mt-40 mt-20 mb-12"
          style={{ position: "relative", zIndex: 1 }}
        >
          <h1 className="lg:text-6xl text-5xl font-bold text-black">
            {activeHero.heading}
          </h1>
          <p className="lg:text-xl text-lg text-black mt-5 mb-12">
            {activeHero.description}
          </p>

          <Link
            to="/contact"
            className="inline-block px-8 py-3 text-xl w-48 text-center text-primary font-semibold rounded-xl bg-secondary"
          >
            Contact Us
          </Link>

          <div className="flex lg:justify-start justify-center gap-3 mt-8">
            {heroes.map((hero, index) => {
              const isActive = index === activeHeroIndex;

              return (
                <button
                  key={hero.heading}
                  type="button"
                  aria-label={`Show hero ${index + 1}`}
                  onClick={() => setActiveHeroIndex(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    isActive ? "w-10 bg-black" : "w-3 bg-black/40"
                  }`}
                />
              );
            })}
          </div>
        </div>
        <div className="lg:col-span-3 col-span-5 md:mt-12 mt-0 flex items-center justify-center">
          <div
            className="w-full flex items-center justify-center overflow-hidden"
            style={{ height: "420px" }}
          >
            <img
              src={activeHero.image}
              alt={activeHero.imageAlt}
              style={{ width: "100%", height: "100%", maxWidth: "640px", objectFit: "contain" }}
            />
          </div>
        </div>
      </div>

      <img src={clouds} alt="" className="absolute right-0 -bottom-2 " />
    </main>
  );
}
