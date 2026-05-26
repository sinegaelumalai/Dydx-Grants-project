import { useRef, useState } from "react";
import Footer from "./Footer";
import {
  FaArrowRight,
  FaArrowLeft,
  FaPlus,
  FaMinus,
} from "react-icons/fa";

  import {
  FaTwitter,
  FaDiscord,
} from "react-icons/fa";

import { FiExternalLink } from "react-icons/fi";

const projects = [
  {
    category: "Crowdfund",
    title: "Funding rates page",
    description:
      "Grant will be used to build a dedicated web app to give traders a view of all dYdX asset funding rates across multiple timeframes.",
  },
  {
    category: "Edition",
    title: "Tradingview integration",
    description:
      "The grant will be used to build a web application that integrates Tradingview strategies into a dYdX Trading account.",
  },
  {
    category: "Entry",
    title: "Rewards optimization research and paper",
    description:
      "The Grant will be used to write a full research report and code samples for rewards maximization.",
  },
  {
    category: "Crowdfund",
    title: "Analytics dashboard",
    description:
      "Build a dashboard for analytics and tracking trading activities with modern UI and charts.",
  },
];

const newsData = [
  {
    title: "Round 9 of approvals",
    date: "January 1, 2022",
  },
  {
    title: "Round 8 of approvals",
    date: "January 1, 2022",
  },
];

const faqData = [
  {
    question: "How do I apply?",
    answer:
      "You can apply by filling out the grant application form and submitting your proposal online.",
  },
  {
    question:
      "Can I apply as a U.S. based person/company?",
    answer:
      "Yes, both individuals and companies from the U.S. can apply.",
  },
  {
    question: "How will I be compensated?",
    answer:
      "Compensation is milestone-based after approval.",
  },
  {
    question:
      "What type of project will qualify for a Grant?",
    answer:
      "Projects related to blockchain, analytics, education and trading tools qualify.",
  },
  {
    question:
      "What is the application timeline? When can I expect to hear back?",
    answer:
      "Applications are reviewed weekly and responses are sent within 2-3 weeks.",
  },
  {
    question:
      "How can I increase my chances of getting funded?",
    answer:
      "Provide a strong roadmap, documentation and clear goals.",
  },
  {
    question:
      "How often do you approve new Rounds of funding?",
    answer:
      "Funding rounds happen multiple times throughout the year.",
  },
];

const Homepage = () => {
  const sliderRef = useRef(null);

  const [openIndex, setOpenIndex] =
    useState(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -400,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 400,
      behavior: "smooth",
    });
  };

  const toggleFAQ = (index) => {
    setOpenIndex(
      openIndex === index ? null : index
    );
  };

  return (
    <div className="w-full min-h-screen bg-black text-white overflow-hidden">
      {/* HERO SECTION */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="flex justify-center">
          <h1
            className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              font-bold
              text-center
              max-w-5xl
              leading-tight
            "
          >
            Powering the future of dYdX through
            community grants
          </h1>
        </div>

        {/* Buttons */}
        <div
          className="
            flex
            flex-col
            sm:flex-row
            items-center
            justify-center
            gap-4
            mt-10
          "
        >
          <button
            className="
              px-8
              py-3
              rounded-xl
              bg-gray-700
              hover:bg-gray-600
              transition
            "
          >
            Discover RFPs
          </button>

          <button
            className="
              px-8
              py-3
              rounded-xl
              bg-purple-600
              hover:bg-purple-500
              transition
            "
          >
            Apply for Grant
          </button>
        </div>

        {/* Stats */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-10
            text-center
            mt-20
          "
        >
          <div>
            <h1 className="text-4xl font-bold">
              100+
            </h1>

            <p className="text-gray-400 mt-2">
              Projects Funded
            </p>
          </div>

          <div>
            <h1 className="text-4xl font-bold">
              $3+ Million
            </h1>

            <p className="text-gray-400 mt-2">
              Awarded
            </p>
          </div>

          <div>
            <h1 className="text-4xl font-bold">
              400+
            </h1>

            <p className="text-gray-400 mt-2">
              Community Builders
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="w-full py-20">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Heading */}
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
              Projects built with grants
            </h1>

            <p className="text-gray-400 mt-6 leading-8">
              Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
              Quisque nulla risus,
              consectetur ut bibendum non.
            </p>

            <a
              href="#"
              className="
                inline-flex
                items-center
                gap-2
                text-purple-500
                mt-8
                font-semibold
              "
            >
              View all funded projects
              <FaArrowRight />
            </a>
          </div>

          {/* Slider Buttons */}
          <div className="flex justify-end gap-4 mt-10 mb-6">
            <button
              onClick={scrollLeft}
              className="
                w-12
                h-12
                rounded-full
                bg-[#2B2944]
                flex
                items-center
                justify-center
                hover:bg-purple-600
                transition
              "
            >
              <FaArrowLeft />
            </button>

            <button
              onClick={scrollRight}
              className="
                w-12
                h-12
                rounded-full
                bg-[#2B2944]
                flex
                items-center
                justify-center
                hover:bg-purple-600
                transition
              "
            >
              <FaArrowRight />
            </button>
          </div>

          {/* Cards */}
          <div
            ref={sliderRef}
            className="
              flex
              gap-6
              overflow-x-hidden
              scroll-smooth
              pb-4
            "
          >
            {projects.map((item, index) => (
              <div
                key={index}
                className="
                  min-w-full
                  md:min-w-[48%]
                  lg:min-w-[32%]

                  bg-[#2B2944]
                  rounded-3xl
                  overflow-hidden
                  border
                  border-white/10
                "
              >
                <div className="h-44 bg-[#23213A]" />

                <div className="p-7">
                  <p className="text-gray-400 text-sm">
                    {item.category}
                  </p>

                  <h1 className="text-2xl font-bold mt-4">
                    {item.title}
                  </h1>

                  <p className="text-gray-300 mt-6 leading-8 text-sm">
                    {item.description}
                  </p>

                  <div className="flex items-center mt-10">
                    <img
                      src="https://i.pravatar.cc/40?img=1"
                      alt=""
                      className="w-10 h-10 rounded-full border-2 border-[#2B2944]"
                    />

                    <img
                      src="https://i.pravatar.cc/40?img=2"
                      alt=""
                      className="-ml-3 w-10 h-10 rounded-full border-2 border-[#2B2944]"
                    />

                    <img
                      src="https://i.pravatar.cc/40?img=3"
                      alt=""
                      className="-ml-3 w-10 h-10 rounded-full border-2 border-[#2B2944]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS SECTION */}
      <section className="w-full py-20">
        <div className="container mx-auto px-4">
          {/* Top Grid */}
          <div
            className="
              relative
              rounded-[40px]
              overflow-hidden

              bg-[linear-gradient(rgba(99,102,241,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.2)_1px,transparent_1px)]
              bg-[size:40px_40px]

              py-20
            "
          >
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
                What’s new?
              </h1>

              <p className="text-gray-300 mt-6 leading-8 text-lg">
                Lorem ipsum dolor sit amet,
                consectetur adipiscing elit.
                Quisque nulla risus.
              </p>

              <a
                href="#"
                className="
                  inline-flex
                  items-center
                  gap-3
                  text-[#5B5BFF]
                  font-semibold
                  mt-8
                  text-lg
                "
              >
                Read more on our blog
                <FaArrowRight />
              </a>
            </div>
          </div>

          {/* News Cards */}
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-8
              mt-10
              max-w-5xl
              mx-auto
            "
          >
            {newsData.map((item, index) => (
              <div
                key={index}
                className="
                  bg-[#3A395A]
                  rounded-[30px]
                  overflow-hidden
                "
              >
                {/* Top */}
                <div
                  className="
                    relative
                    h-[260px]

                    border-[4px]
                    border-[#5B5BFF]

                    rounded-[30px]

                    bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)]
                    bg-[size:30px_30px]
                    bg-[#1B1B2F]
                  "
                >
                  <div
                    className="
                      absolute
                      w-[230px]
                      h-[150px]
                      border
                      border-[#5B5BFF]
                      rounded-full
                      top-14
                      left-1/2
                      -translate-x-1/2
                    "
                  />

                  <div className="relative z-10 p-10">
                    <p className="text-gray-400 text-sm">
                      Funding round
                    </p>

                    <h1 className="text-4xl lg:text-5xl font-bold mt-3">
                      {item.title}
                    </h1>
                  </div>
                </div>

                {/* Bottom */}
                <div className="p-8">
                  <p className="text-gray-300 text-xl">
                    Funding round
                  </p>

                  <h1 className="text-3xl font-bold mt-4">
                    {item.title}
                  </h1>

                  <p className="text-gray-300 mt-10 text-xl">
                    {item.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="w-full py-5">
        <div className="container mx-auto px-4 lg:px-8">
          <div
            className="
              py-2
              px-4
              lg:px-10
            "
          >
            {/* Heading */}
            <div className=" mx-auto text-center">
              <div className="">
                <h1
                  className="
                  text-3xl
                  md:4xl
                    lg:text-5xl
                    font-bold
                    
                  "
                >
                  Frequently asked
                  questions
                </h1>
              </div>

              <p
                className="
                  text-gray-300
                  mt-10
                  lg:text-lg
                  text-lg
                  leading-8
                  max-w-3xl
                  mx-auto
                "
              >
                Lorem ipsum dolor sit amet,
                consectetur adipiscing elit.
                Quisque nulla risus.
                Lorem ipsum dolor sit amet,
                consectetur adipiscing elit.
                Quisque nulla risus.
              </p>
            </div>

            {/* FAQ */}
            <div className="max-w-4xl mx-auto mt-15">
              {faqData.map((item, index) => (
                <div
                  key={index}
                  className="
                    border-b
                    border-t 
                    border-[#5B5BFF]/40
                  "
                >
                  <button
                    onClick={() =>
                      toggleFAQ(index)
                    }
                    className="
                      w-full
                      flex
                      items-start
                      justify-between
                      gap-6
                      py-6
                      text-left
                    "
                  >
                    <h1
                      className="
                        text-lg
                        lg:text-3xl
                        leading-snug
                      "
                    >
                      {item.question}
                    </h1>

                    <div className="text-2xl mt-2">
                      {openIndex === index ? (
                        <FaMinus />
                      ) : (
                        <FaPlus />
                      )}
                    </div>
                  </button>

                  <div
                    className={`
                      overflow-hidden
                      transition-all
                      duration-300

                      ${
                        openIndex === index
                          ? "max-h-40 pb-8"
                          : "max-h-0"
                      }
                    `}
                  >
                    <p
                      className="
                        text-gray-300
                        text-lg
                        leading-8
                        pr-10
                      "
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* APPLICATION PROCESS SECTION */}
<section className="w-full bg-black text-white ">
  <div className="container mx-auto px-4 lg:px-8">

    {/* TOP GRID */}
    <div
      className="
        py-10
        lg:py-15
        px-4
        lg:px-10
      "
    >
      {/* HEADING */}
      <div className="max-w-3xl mx-auto text-center">
        <div className="relative inline-block">

          <h1
            className="
              text-3xl
              sm:text-3xl
              lg:text-5xl
              font-bold
              leading-tight
            "
          >
            Application process
          </h1>

         
          
        </div>

        {/* Description */}
        <p
          className="
            text-gray-300
            mt-5
            text-lg
            leading-8
            max-w-3xl
            mx-auto
          "
        >
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
          Quisque nulla risus,
          consectetur ut bibendum non,
          gravida non libero.
        </p>
      </div>

      {/* PROCESS CARDS */}
      <div
        className="
          grid
          grid-cols-1
          lg:grid-cols-3
          gap-8
          mt-7
          
        "
      >

        {/* CARD 1 */}
        <div
          className="
            bg-[#3B3A5B]
            rounded-[30px]
            p-5
            flex
            flex-col
            gap-10
          "
        >
          {/* Number */}
          <h1
            className="
              text-6xl
              font-light
              text-white
            "
          >
            1
          </h1>

          {/* Content */}
          <div>
            <h1
              className="
                lg:text-4xl
                text-2xl
                font-bold
                mb-6
              "
            >
              Apply
            </h1>

            <p
              className="
                text-gray-200
                lg:text-xl
                text-sm
                leading-10
              "
            >
              Submit a complete application to the dYdX
              Grants Team including as many details as
              possible about the proposed idea and their
              background.
            </p>
          </div>


         
        </div>

        {/* CARD 2 */}
        <div
          className="
            relative
            bg-[#3B3A5B]
            rounded-[30px]
            p-10
            min-h-[500px]

            rotate-1

            flex
            flex-col
            gap-7
          "
        >
          {/* Number */}
          <h1
            className="
              text-6xl
              font-light
              text-white
            "
          >
            2
          </h1>

          {/* Content */}
          <div>
            <h1
              className="
                lg:text-4xl
                text-2xl
                font-bold
                mb-6
              "
            >
              Interview
            </h1>

            <p
              className="
                text-gray-200
                lg:text-xl
                leading-10
                text-sm
              "
            >
              If your application is selected,
              the dYdX Grants will conduct 1-2
              interviews to collect more information
              on the Applicant’s background and the proposal.
            </p>
          </div>

    

         
        </div>

        {/* CARD 3 */}
        <div
          className="
            
            bg-[#3B3A5B]
            rounded-[30px]
            p-10
            min-h-[500px]

            flex
            flex-col
            gap-7
          "
        >
          {/* Number */}
          <h1
            className="
              text-6xl
              font-light
              text-white
            "
          >
            3
          </h1>

          {/* Content */}
          <div>
            <h1
              className="
              text-2xl
                lg:text-4xl
                font-bold
                mb-6
              "
            >
              Grant offer
            </h1>

            <p
              className="
                text-gray-200
                lg:text-xl
                text-sm
                leading-10
              "
            >
              The dYdX Grants team will determine if
              the proposal fits into the grant program.
              A vesting schedule and timeline for product
              development reports will also be determined
              in the offer.
            </p>
          </div>
        </div>

      </div>
    </div>
  </div>
</section>
{/* CTA SECTION */}
<section className="w-full bg-black py-20 px-4 overflow-hidden">
  <div className="container mx-auto">

    <div
      className="
        relative
        overflow-hidden

        rounded-[35px]
        lg:rounded-[45px]

        px-6
        sm:px-10
        lg:px-20

        py-16
        lg:py-24

        text-center

        bg-gradient-to-r
        from-[#6B63FF]
        via-[#6C63FF]
        to-[#6B63FF]

        shadow-[0_0_60px_rgba(108,99,255,0.55)]
      "
    >

      {/* Small Text */}
      <p
        className="
          text-lg
          lg:text-2xl
          text-white/90
          mb-6
        "
      >
        Have a project in mind?
      </p>

      {/* Heading */}
      <h1
        className="
          text-4xl
          sm:text-5xl
          lg:text-7xl

          font-bold
          leading-tight

          text-white
        "
      >
        Let’s create something awesome.
      </h1>

      {/* Button */}
      <div className="mt-10 lg:mt-14">
        <button
          className="
            inline-flex
            items-center
            gap-4

            bg-white
            text-[#6B63FF]

            px-8
            lg:px-10

            py-4
            lg:py-5

            rounded-2xl

            text-lg
            lg:text-2xl

            font-semibold

            hover:scale-105
            transition
            duration-300
          "
        >
          Apply for grant

          <span className="text-2xl">
            →
          </span>
        </button>
      </div>

    </div>
  </div>
</section>
{/* FOOTER */}
<Footer/>
    </div>

  );
};

export default Homepage;