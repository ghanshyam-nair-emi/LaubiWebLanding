import { useEffect, useState } from "react";
import chart from "../../images/graphhome.png";
import hero1 from "../../images/hero1.png";
import hero2 from "../../images/hero2.png";
import hero3 from "../../images/hero3.png";

const CAROUSEL_IMAGES = [hero1, hero2, hero3];

export function Problem() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setActiveIndex((i) => (i + 1) % CAROUSEL_IMAGES.length);
        setVisible(true);
      }, 300);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  function goTo(index) {
    if (index === activeIndex) return;
    setVisible(false);
    setTimeout(() => {
      setActiveIndex(index);
      setVisible(true);
    }, 300);
  }

  return (
    <div className="md:mb-32 mb-16 pt-12" id="om-kofisar">
      {/* Row 1 — text left, chart right */}
      <div className="grid grid-cols-2 lg:w-10/12 w-11/12 mx-auto">
        <div className="mt-12 lg:col-span-1 col-span-2 lg:text-left text-center">
          <h1 className="lg:text-6xl text-5xl font-bold text-black">
            Why a Mobile-First Intercom System?
          </h1>
          <p className="lg:text-xl text-lg text-black mt-5">
            Laubi is redefining residential security in an Indian smart home market projected to reach $3.5 billion by 2030. In a landscape where urban gated communities see a 47% reduction in unauthorized entries through digital verification, our app-based intercom replaces outdated hardware with a streamlined, mobile-first experience. By centralizing visitor management and emergency alerts into a single destination, Laubi caters to the 750 million smartphone users in India who prioritize instant, remote control over their home safety. It's more than just a notification—it's a high-utility hub that brings modern efficiency to the 41% of metropolitan households now adopting smart security.
          </p>
        </div>
        <div className="text-white lg:ml-20 mt-12 lg:mx-0 mx-auto w-10/12 lg:col-span-1 col-span-2">
          <img src={chart} alt="Growth chart" />
        </div>
      </div>

      {/* Row 2 — carousel left, text right */}
      <div className="grid grid-cols-2 lg:w-10/12 w-11/12 mx-auto mt-32">
        <div className="lg:mx-0 mx-auto w-10/12 lg:col-span-1 col-span-2">
          <div className="relative w-full" style={{ maxWidth: "600px", margin: "0 auto" }}>
            <img
              src={CAROUSEL_IMAGES[activeIndex]}
              alt={`Feature highlight ${activeIndex + 1}`}
              style={{
                opacity: visible ? 1 : 0,
                transition: "opacity 0.3s ease-in-out",
                width: "100%",
                height: "780px",
                objectFit: "contain",
              }}
            />
          </div>

          <div className="flex justify-center gap-3 mt-5">
            {CAROUSEL_IMAGES.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show image ${index + 1}`}
                onClick={() => goTo(index)}
                style={{
                  width: index === activeIndex ? "2.5rem" : "0.75rem",
                  height: "0.75rem",
                  borderRadius: "9999px",
                  background: index === activeIndex ? "#000" : "rgba(0,0,0,0.25)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>

        <div className="md:mt-0 mt-12 lg:col-span-1 col-span-2 lg:text-left text-center">
          <h1 className="lg:text-6xl text-5xl font-bold text-black">
            The Current Problem: Delayed Deliveries, Unmanaged Visitors, and Missed Alerts
          </h1>
          <p className="lg:text-xl text-lg text-black mt-5">
            In India's rapidly urbanizing landscape, gated communities face a critical challenge: managing the daily influx of visitors, deliveries, and security alerts. Traditional intercom systems, reliant on physical buzzers and manual verification, lead to delayed responses and missed notifications. With an average of 7+ visitor events per household daily, residents often find themselves overwhelmed by the sheer volume of interactions at their doorstep. This results in a fragmented experience where important alerts are buried under a sea of notifications, leading to security risks and missed opportunities for timely action. Laubi addresses this problem head-on by centralizing all visitor management and security alerts into a single, intuitive mobile app, ensuring that residents can respond instantly and stay connected to their home's safety like never before.
          </p>
        </div>
      </div>
    </div>
  );
}
