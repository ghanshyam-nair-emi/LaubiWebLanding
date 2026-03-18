import houseIcon from "../../images/hom1_transparent.png"; 
import bellIcon from "../../images/bell_transparent.png"; 
import phoneIcon from "../../images/phone_transparent.png"; 
import Slider from "react-input-slider";
import { useState } from "react";
import wave from "../../images/reefmain_transparent.png"; // Rename your reef import
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faCalculator } from "@fortawesome/free-solid-svg-icons";

export function Calculator() {
  const [households, setHouseholds] = useState(1);
  const [showCalculations, setShowCalculations] = useState(false);

  // Stats logic
  const dailyEventsPerHouse = 7; 
  const monthlyEvents = households * dailyEventsPerHouse * 30;
  // Assuming Laubi digitizes 90% of manual calls/physical door interruptions
  const digitizedEvents = Math.round(monthlyEvents * 0.9);

  return (
    <main className="bg-primary relative" id="impact-calculator">
      <div className="bg-primary lg:pt-32 lg:pb-64 pb-16 pt-16 lg:w-auto w-11/12 mx-auto" id="calculator">
        <div className="lg:w-7/12 w-11/12 mx-auto ">
          <h1 className="max-w-2xl mx-auto lg:text-6xl text-5xl font-bold text-center text-black ">
            How Much Difference Does Laubi make? 
          </h1>
          <p className="max-w-2xl lg:text-xl text-lg text-center text-black mx-auto mt-5">
            On average, an Indian household manages 7+ visitor events daily. Adjust the slider to see how Laubi centralizes these interruptions into a single digital destination for your society.
          </p>
          <div className="mt-6 w-48 mx-auto">
            <Slider
              styles={{
                active: { backgroundColor: "#fff" },
                track: { backgroundColor: "#edfffb" },
                thumb: { width: 12, height: 12, backgroundColor: "#000" },
              }}
              axis="x"
              xmin={1}
              xmax={100}
              x={households}
              onChange={({ x }) => setHouseholds(x)}
            />
          </div>
        </div>

        <div className="xl:w-8/12 w-11/12 grid lg:grid-cols-3 grid-cols-1 grid-flow-row lg:gap-3 gap-6 lg:mt-36 mt-16 text-black mx-auto">
          {/* Section 1: Households */}
          <div className="flex lg:border-none border-b-2 border-gray-500 pb-3">
            <img src={houseIcon} className="lg:h-20 h-auto lg:w-auto w-12 lg:mr-6 mr-4" alt="Houses" />
            <span className="lg:block flex items-baseline gap-3">
              <h1 className="lg:text-6xl text-4xl font-bold">{households}</h1>
              <p className="lg:text-2xl text-xl">{households > 1 ? "Households" : "Household"}</p>
            </span>
          </div>

          {/* Section 2: Total Monthly Traffic */}
          <div className="flex lg:ml-0 lg:border-none border-b-2 border-gray-500 pb-3">
            <img src={bellIcon} className="lg:h-24 lg:w-auto w-12 h-auto lg:mr-6 mr-4" alt="Notifications" />
            <span className="lg:block flex items-baseline gap-3">
              <h1 className="lg:text-6xl text-4xl font-bold">{monthlyEvents.toLocaleString()}</h1>
              <p className="lg:text-2xl text-xl">Monthly visitor & delivery events</p>
            </span>
          </div>

          {/* Section 3: Digitized Actions */}
          <div className="flex lg:ml-0 lg:border-none border-b-2 border-gray-500 pb-3">
            <img src={phoneIcon} className="lg:h-20 mt-3 h-auto lg:w-auto w-12 lg:mr-6 mr-4" alt="App Actions" />
            <span className="lg:block flex items-baseline gap-3">
              <h1 className="lg:text-6xl text-4xl font-bold">{digitizedEvents.toLocaleString()}</h1>
              <p className="lg:text-2xl text-xl">Events streamlined via Laubi App</p>
            </span>
          </div>
        </div>

        <div className="mt-16 mx-auto w-full text-center lg:mb-32 mb-0">
          <button className="text-xl text-black" onClick={() => setShowCalculations(!showCalculations)}>
            {showCalculations ? (
              <span><FontAwesomeIcon icon={faTimes} className="mr-2 text-md" /> Hide Logic</span>
            ) : (
              <span><FontAwesomeIcon icon={faCalculator} className="mr-2 text-md opacity-30 " /> Show Logic</span>
            )}
          </button>

          {showCalculations ? (
            <div className="mt-4 text-black text-lg md:w-1/2 w-11/12 mx-auto">
              Calculations are based on average Indian metropolitan gated community data: ~7 daily events per house 
              (3-4 recurring domestic staff, 2 e-commerce/food deliveries, and 1 guest/service). 
              Laubi digitizes roughly 90% of these interactions, reducing manual security calls and door interruptions.
            </div>
          ) : null}
        </div>
        <img src={wave} className="absolute -bottom-10 w-screen lg:block hidden" alt="Footer Wave" />
      </div>
    </main>
  );
}
