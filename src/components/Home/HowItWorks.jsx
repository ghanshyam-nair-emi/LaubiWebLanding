import iconOne from "../../images/hand_transparent.png";
import iconTwo from "../../images/iconOne.png";
import iconThree from "../../images/iconThree.png";
import trailer from "../../images/trailer.gif";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faPlayCircle } from "@fortawesome/free-solid-svg-icons";

const texts = [
  {
    image: iconOne,
    title: "The \"One-Tap\" Goal",
    text: "Laubi transforms static alerts into instant actions. By embedding quick-reply buttons and task triggers directly into the notification, we ensure users complete their workflows in a single tap without ever having to open the full app interface.",
  },
  {
    image: iconTwo,
    title: "The \"Clean UI\" Rule",
    text: "Say goodbye to notification clutter. Laubi acts as a single, intelligent destination that syncs across all your devices; once an alert is addressed on one screen, it vanishes everywhere else, keeping your digital workspace pristine and distraction-free.",
  },
  {
    image: iconThree,
    title: "The \"Widget-ized\" Alert",
    text: "Laubi turns simple pings into powerful micro-apps. Each notification is a dynamic widget containing rich data and live updates, allowing you to monitor progress or manage complex settings through a compact, intercom-style overlay.",
  },
];


export function HowItWorks() {
  return (
    <div
      className="lg:pt-24 bg-white pt-16 lg:pb-32 pb-12 w-10/12 mx-auto"
      id="om-lome"
    >
      <h1 className="text-center lg:text-6xl text-5xl font-bold text-black ">
        Why Choose Laubi?
      </h1>
      <p className="text-center lg:text-xl text-lg text-black mx-auto mt-5 lg:mb-14 mb-16 max-w-3xl">
        Laubi is more than just a smart intercom system; it's a gateway to a safer, more convenient, and connected lifestyle. With Laubi, you can see who's at your door, speak to visitors, and unlock it remotely from anywhere in the world. Say goodbye to traditional buzzers and wires, and embrace the future of home security with Laubi. Experience the freedom of opening your door without opening it, and stay connected to your home like never before.  
      </p>

      <a
        className="relative w-full"
        href="https://vimeo.com/726185231"
        target="_blank"
      >
        <img src={trailer} className="object-fill w-full rounded-3xl" />
      </a>

      <div className="lg:mb-32 mb-20 grid lg:grid-cols-3 grid-cols-1 gap-14 pt-24 lg:text-left text-center ">
        {texts.map((item) => {
          return (
            <div className="text-center">
              <img src={item.image} className="h-20 mb-4 mx-auto" />
              <h1 className="text-3xl text-black pb-3 font-semibold">
                {item.title}
              </h1>
              <p className="lg:text-xl text-lg font-light text-black">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mx-auto text-center w-11/12">
        <a
          className="px-8 py-3 md:text-xl text-md text-center text-white font-semibold rounded-xl bg-coral w-full"
          href="https://updatesbylaubi.blogspot.com/"
          target="_blank"
        >
          News and Updates
        </a>
      </div>
    </div>
  );
}
