import { FaTwitter, FaDiscord } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white py-10 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div
          className="
            flex
            flex-col
            lg:flex-row

            items-start
            lg:items-center

            justify-between

            gap-12
            lg:gap-16
          "
        >

          {/* LEFT SIDE */}
          <div
            className="
              flex
              flex-col
              lg:flex-row

              items-start
              lg:items-center

              gap-10
              lg:gap-14

              text-left
              lg:text-left

              w-full
              lg:w-auto
            "
          >

            {/* LOGO */}
            <div
              className="
                w-20
                h-20

                sm:w-24
                sm:h-24

                lg:w-20
                lg:h-20

                rounded-full
                border
                border-dashed
                border-[#6B63FF]

                flex
                items-center
                justify-center

                flex-shrink-0
              "
            >
              <h1
                className="
                  text-4xl
                  sm:text-5xl
                  lg:text-4xl

                  font-bold
                "
              >
                X
              </h1>
            </div>

            {/* NAV LINKS */}
            <div
              className="
                flex
                flex-col
                md:flex-col
                lg:flex-row

                items-start
                lg:items-center

                gap-5
                lg:gap-10

                text-base
                sm:text-lg
                lg:text-lg

                font-medium

                text-left
                lg:text-left

                w-full
                lg:w-auto
              "
            >

              <a
                href="#"
                className="
                  hover:text-[#6B63FF]
                  transition
                "
              >
                About
              </a>

              <a
                href="#"
                className="
                  hover:text-[#6B63FF]
                  transition
                "
              >
                FAQ
              </a>

              <a
                href="#"
                className="
                  hover:text-[#6B63FF]
                  transition
                "
              >
                Brand assets
              </a>

              <a
                href="#"
                className="
                  inline-flex
                  items-center
                  gap-2

                  hover:text-[#6B63FF]
                  transition
                "
              >
                dYdX Foundation
                <FiExternalLink />
              </a>

              <a
                href="#"
                className="
                  inline-flex
                  items-center
                  gap-2

                  hover:text-[#6B63FF]
                  transition
                "
              >
                dYdX trading
                <FiExternalLink />
              </a>

            </div>
          </div>

          {/* RIGHT SIDE SOCIAL ICONS */}
          <div
            className="
              flex
              items-center

              gap-6
              sm:gap-8

              text-2xl
              sm:text-3xl
            "
          >

            <a
              href="#"
              className="
                hover:text-[#6B63FF]
                transition
              "
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              className="
                hover:text-[#6B63FF]
                transition
              "
            >
              <FaDiscord />
            </a>

          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;