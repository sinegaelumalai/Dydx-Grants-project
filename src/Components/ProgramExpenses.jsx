import { FiExternalLink } from "react-icons/fi";
import Footer from "./Footer";

const ProgramExpenses = () => {
  const expenses = [
    {
      title: "Airtable Yearly Subscription",
      type: "Vendor",
      desc: "Airtable is used to build the application form and store all application data.",
      amount: "$500.00",
    },
    {
      title: "Expense title",
      type: "Type",
      desc: "Description",
      amount: "$500.00",
    },
    {
      title: "Expense title",
      type: "Type",
      desc: "Description",
      amount: "$500.00",
    },
    {
      title: "Expense title",
      type: "Type",
      desc: "Description",
      amount: "$500.00",
    },
    {
      title: "Expense title",
      type: "Type",
      desc: "Description",
      amount: "$500.00",
    },
    {
      title: "Expense title",
      type: "Type",
      desc: "Description",
      amount: "$500.00",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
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

          {/* FILTER BUTTONS */}
          <div className="mt-8 lg:mt-12">
            <div className="w-full overflow-x-auto scrollbar-hide">
              
              <div
                 className="
    flex
    items-center
    justify-center

    gap-4
    sm:gap-6
    lg:gap-15

    min-w-max
    w-full

    px-1
    py-2
  "
              >
                <button
                  className="
                    bg-[#5B5877]

                    px-5
                    sm:px-6

                    py-2.5

                    rounded-xl

                    text-sm
                    sm:text-base
                    lg:text-lg

                    whitespace-nowrap

                    transition-all
                    duration-300

                    hover:bg-[#6B63FF]
                  "
                >
                  All
                </button>

                {["Category", "Category", "Category", "Category"].map(
                  (item, index) => (
                    <button
                      key={index}
                      className="
                        text-sm
                        sm:text-base
                        lg:text-lg

                        text-white/80

                        whitespace-nowrap

                        hover:text-[#6B63FF]

                        transition-all
                        duration-300
                      "
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* EXPENSE CARDS */}
      <section className="w-full bg-black pb-10 sm:pb-14 lg:pb-20 px-4">
        
        <div className="max-w-5xl mx-auto flex flex-col gap-5 sm:gap-6">

          {expenses.map((item, index) => (
            <div
              key={index}
              className="
                w-full

                bg-[#3D3B5B]
                border border-[#57537A]

                rounded-3xl

                p-5
                sm:p-6
                lg:p-7

                transition-all
                duration-300

                hover:scale-[1.01]
              "
            >

              {/* TOP */}
              <div
                className="
                  flex
                  items-start
                  justify-between

                  gap-4
                "
              >

                {/* LEFT */}
                <div className="flex-1 min-w-0">
                  
                  <h2
                    className="
                      text-white
                      font-semibold

                      text-xl
                      sm:text-2xl
                      lg:text-3xl

                      leading-snug
                    "
                  >
                    {item.title}
                  </h2>

                  <p
                    className="
                      text-[#A8A7BE]

                      mt-2

                      text-base
                      sm:text-lg
                      lg:text-xl
                    "
                  >
                    {item.type}
                  </p>

                </div>

                {/* RIGHT */}
                <div
                  className="
                    flex
                    items-center

                    gap-2
                    sm:gap-3

                    flex-shrink-0
                  "
                >
                  
                  <p
                    className="
                      text-white

                      text-base
                      sm:text-lg
                      lg:text-xl

                      font-medium
                    "
                  >
                    {item.amount}
                  </p>

                  <button
                    className="
                      text-[#C9C8DB]

                      hover:text-white

                      transition-all
                      duration-300

                      text-lg
                      sm:text-xl
                    "
                  >
                    <FiExternalLink />
                  </button>

                </div>

              </div>

              {/* DESCRIPTION */}
              <p
                className="
                  text-white

                  mt-5

                  text-sm
                  sm:text-base
                  lg:text-lg

                  leading-relaxed

                  max-w-3xl
                "
              >
                {item.desc}
              </p>

            </div>
          ))}

        </div>
      </section>
      <Footer/>

    </>
  );
};

export default ProgramExpenses;