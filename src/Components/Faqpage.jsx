import { FiPlus } from "react-icons/fi";
import Footer from "./Footer";

const faqSections = [
  {
    title: "Grant application process",
    questions: [
      "How do I apply?",
      "Can I apply as a U.S. based person/company?",
      "How will I be compensated?",
      "What type of project will qualify for a Grant?",
      "What is the application timeline? When can I expect to hear back?",
      "How can I increase my chances of getting funded?",
      "How often do you approve new Rounds of funding?",
    ],
  },

  {
    title: "Selection criteria",
    questions: [
      "What is the dYdX Grants Trust?",
      "Where are funds held?",
      "When was the program launched?",
      "Who are the Trustees?",
      "What and who is the Enforcer?",
    ],
  },

  {
    title: "The Grants Trust",
    questions: [
      "What is the dYdX Grants Trust?",
      "Where are funds held?",
      "When was the program launched?",
      "Who are the Trustees?",
      "What and who is the Enforcer?",
    ],
  },
];
const FaqPage = () => {
    return ( 
        <>
        <section className="w-full bg-black text-white py-10 sm:py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* TITLE */}
          <div className="text-center">
            <h1
              className="
                text-3xl
                sm:text-4xl
                lg:text-6xl

                font-semibold
                leading-tight
              "
            >
              Program expenses
            </h1>
          </div>
          <section className="w-full bg-black text-white py-12 sm:py-16 lg:py-24 px-4">
      
      <div className="max-w-5xl mx-auto">

        {faqSections.map((section, index) => (
          <div
            key={index}
            className={`
              ${index !== 0 ? "mt-16 sm:mt-20 lg:mt-28" : ""}
            `}
          >

            {/* SECTION TITLE */}
            <h2
              className="
                text-2xl
                sm:text-3xl
                lg:text-4xl

                font-semibold

                mb-8
                sm:mb-10
              "
            >
              {section.title}
            </h2>

            {/* FAQ ITEMS */}
            <div className="flex flex-col">

              {section.questions.map((question, idx) => (
                <div
                  key={idx}
                  className="
                    border-t
                    border-[#2A2945]

                    py-5
                    sm:py-6
                    lg:py-7

                    cursor-pointer

                    transition-all
                    duration-300

                    hover:border-[#6B63FF]
                  "
                >

                  <div
                    className="
                      flex
                      items-start
                      justify-between

                      gap-4
                    "
                  >

                    {/* QUESTION */}
                    <h3
                      className="
                        text-sm
                        sm:text-lg
                        lg:text-xl

                        font-medium

                        leading-relaxed

                        max-w-[90%]
                      "
                    >
                      {question}
                    </h3>

                    {/* ICON */}
                    <span
                      className="
                        text-xl
                        sm:text-2xl

                        text-white

                        flex-shrink-0
                      "
                    >
                      <FiPlus />
                    </span>

                  </div>

                </div>
              ))}

            </div>

          </div>
        ))}

      </div>
    </section>
        <section className="w-full bg-black py-20 px-4 overflow-hidden">
  <div className="container mx-auto">

    <div
      className="
        relative
        overflow-hidden

        rounded-[35px]
        lg:rounded-[35px]

        px-6
        sm:px-10
        lg:px-20

        py-5
        lg:py-5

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
          text-xl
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

            text-sm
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

        </div>
      </section>
      <Footer/>
        </>
     );
}
 
export default FaqPage;