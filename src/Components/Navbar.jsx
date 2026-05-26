import { useState } from "react";
import {
  HiMenuAlt3,
  HiX,
} from "react-icons/hi";

import { Link, useNavigate } from "react-router-dom";

import logo from "../images/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] =
    useState(false);

      let navigate = useNavigate()

  const navLinks = [
    {
      name: "Discover initiatives",
      path: "/Discover",
    },
    {
      name: "Funded grants",
      path: "/funded-grants",
    },
    {
      name: "Program expenses",
      path: "/program-expenses",
    },
    {
      name: "Blog",
      path: "/blog",
    },
    {
      name: "FAQ",
      path: "/faq",
    }
  ];


  function naviagteToApplyGrant() {
    navigate('/apply-grant')
  }
  return (
    <>
      {/* NAVBAR */}
      <nav className="w-full bg-black text-white">
        <div className="container mx-auto px-4 lg:px-8">

          {/* NAV CONTAINER */}
          <div
            className="
              flex
              items-center
              justify-between

              h-20
              lg:h-24
            "
          >

            {/* LOGO */}
            <Link
              to="/"
              className="flex-shrink-0"
            >
              <img
                src={logo}
                alt="logo"
                className="
                  w-20
                  sm:w-24
                  lg:w-32
                  xl:w-40

                  object-contain
                "
              />
            </Link>

            {/* DESKTOP MENU */}
            <div
              className="
                hidden
                md:flex

                items-center

                gap-5
                lg:gap-7
                xl:gap-10
              "
            >

              {/* LINKS */}
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="
                    text-[13px]
                    lg:text-[15px]
                    xl:text-[17px]

                    font-semibold

                    text-gray-200

                    hover:text-[#6C63FF]

                    whitespace-nowrap

                    transition-all
                    duration-300
                  "
                >
                  {link.name}
                </Link>
              ))}

              {/* BUTTON */}
              <button
                className="
                  bg-[#6C63FF]
                  hover:bg-[#7a72ff]

                  px-4
                  lg:px-6
                  xl:px-8

                  py-2.5
                  lg:py-3
                  xl:py-4

                  rounded-xl
                  xl:rounded-2xl

                  text-sm
                  lg:text-base
                  xl:text-lg

                  font-semibold

                  transition-all
                  duration-300

                  whitespace-nowrap
                "
                onClick={naviagteToApplyGrant}
              >
                Apply for grant
              </button>
            </div>

            {/* MOBILE RIGHT SIDE */}
            <div
              className="
                flex
                items-center
                gap-3

                md:hidden
              "
            >

              {/* MOBILE BUTTON */}
              <button
                className="
                  bg-[#6C63FF]
                  hover:bg-[#7a72ff]

                  px-4
                  py-2.5

                  rounded-xl

                  text-sm
                  font-semibold

                  transition-all
                  duration-300
                "
              >
                Apply
              </button>

              {/* MENU BUTTON */}
              <button
                onClick={() =>
                  setIsOpen(!isOpen)
                }
                className="z-50 relative"
              >
                {isOpen ? (
                  <HiX className="text-3xl text-white" />
                ) : (
                  <HiMenuAlt3 className="text-3xl text-white" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`
          fixed
          top-0
          left-0

          w-full
          h-screen

          bg-[#3E3D5B]

          z-40

          md:hidden

          transition-all
          duration-500
          ease-in-out

          ${
            isOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      >

        {/* MOBILE LINKS */}
        <div
          className="
            flex
            flex-col

            items-center
            justify-center

            h-full

            gap-8

            px-6

            text-center
          "
        >

          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              onClick={() =>
                setIsOpen(false)
              }
              className="
                text-2xl
                sm:text-3xl

                font-semibold

                text-white

                hover:text-[#6C63FF]

                transition-all
                duration-300
              "
            >
              {link.name}
            </Link>
          ))}

          {/* MOBILE APPLY BUTTON */}
          <button
            className="
              mt-6

              bg-[#6C63FF]
              hover:bg-[#7a72ff]

              px-8
              py-4

              rounded-2xl

              text-lg
              font-semibold

              transition-all
              duration-300
            "
          >
            Apply for grant
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;