import Footer from "./Footer";

const Discover = () => {
    const projects = [
  {
    title: "Funding Rate Page",
    desc: "Page that provides a live look at all funding rates with popular timeframes in annualized format",
    amount: "$45,000 - $85,000",
    status: "Funded",
    color: "bg-[#1B1A2E]",
  },
  {
    title: "CLI Trading Tool",
    desc: "Self-hosted CLI tool leveraging the dYdX API to allow all functionalities from a terminal",
    amount: "$25,000 - $40,000",
    status: "Funded",
    color: "bg-[#1B1A2E]",
  },
  {
    title: "New Language SDKs",
    desc: "Replicate existing Python SDK to new programming languages with all the same features",
    amount: "$25,000 - $40,000",
    status: "Open",
    color: "bg-[#6C63FF]",
  },
  {
    title: "Liquidation Alert Tool",
    desc: "Self-hosted tool that alerts the trader of upcoming liquidation prices across multiple messaging venues",
    amount: "$30,000 - $50,000",
    status: "Completed ✓",
    color: "bg-[#20C997]",
  },
  {
    title: "Governance Dashboard",
    desc: "Governance page to promote discussions, proposals, delegation and voting",
    amount: "$30,000 - $50,000",
    status: "Funded",
    color: "bg-[#1B1A2E]",
  },
  {
    title: "Delegation Tool",
    desc: "Webpage to allow active participants to market their voting and enable direct delegation from DYDX holders",
    amount: "$15,000 - $30,000",
    status: "Funded",
    color: "bg-[#1B1A2E]",
  },
  {
    title: "Newsletter",
    desc: "Weekly or Monthly newsletters promoting and educating the dYdX platform",
    amount: "$10,000 - $20,000",
    status: "Funded",
    color: "bg-[#1B1A2E]",
  },
  {
    title: "Academy Contributions",
    desc: "Webpages, Courses, Glossaries and Youtube libraries educating new users on dYdX",
    amount: "$10,000 - $25,000",
    status: "Funded",
    color: "bg-[#1B1A2E]",
  },
  {
    title: "Discord bots",
    desc: "Additional Discord bots that notify members of activity on dYdX and governance",
    amount: "$10,000 - $25,000",
    status: "Open",
    color: "bg-[#6C63FF]",
  },
  {
    title: "Reward tracking & Simulator",
    desc: "Page or tool that allows traders to calculate future rewards and simulate earnings from activity",
    amount: "$20,000 - $30,000",
    status: "Funded",
    color: "bg-[#1B1A2E]",
  },
];
    return (  
        <>
        <div className="">
            {/* DISCOVER SECTION */}
<section className="w-full bg-black text-white pt-10 lg:py-16 sm:py-10 overflow-hidden">
  <div className="container mx-auto px-5 sm:px-6 lg:px-8">

    {/* CONTENT */}
    <div
      className="
        max-w-7xl
        mx-auto
        text-center
      "
    >

      {/* HEADING */}
      <h1
        className="
          text-4xl
          sm:text-5xl
          md:text-6xl
          lg:text-7xl

          font-bold
          leading-[1.1]

          tracking-tight
        "
      >
        Discover initiatives

        <span
          className="
            block

            mt-4
            sm:mt-5
            lg:inline
            lg:mt-0
          "
        >
          (RFPs)
        </span>
      </h1>

      {/* DESCRIPTION */}
      <p
        className="
          mt-5
          sm:mt-14
          lg:mt-8

          text-2xl
          sm:text-3xl
          lg:text-xl

          text-gray-300

          leading-[1.8]
          lg:leading-[50px]

          max-w-[850px]
          mx-auto
        "
      >
        The list below includes initial ideas
        that we think could make excellent
        Grants. This is a living list that will
        continue to update as ideas popup.
      </p>

    </div>
  </div>
  {/* FILTER TABS */}
<div className="w-full flex justify-center px-4 py-6 sm:py-8 lg:py-10">
  <div
    className="
      flex
      items-center
      justify-center

      gap-3
      sm:gap-5
      lg:gap-8

      flex-wrap

      w-full
      px-2
      sm:px-4
    "
  >
    {/* ACTIVE TAB */}
    <button
      className="
        bg-[#3B3A5B]

        px-5
        sm:px-7
        lg:px-8

        py-2.5
        sm:py-3
        lg:py-4

        rounded-xl
        sm:rounded-2xl

        text-sm
        sm:text-lg
        lg:text-xl

        font-semibold
        text-white

        whitespace-nowrap

        transition-all
        duration-300
      "
    >
      All
    </button>

    {/* OTHER TABS */}
    {["Open", "Funded", "Completed"].map((tab) => (
      <button
        key={tab}
        className="
          text-sm
          sm:text-lg
          lg:text-xl

          font-semibold

          text-white/80

          hover:text-[#6B63FF]

          transition-all
          duration-300

          whitespace-nowrap
        "
      >
        {tab}
      </button>
    ))}
  </div>
</div>
</section>

<section className="w-full bg-black  px-4 sm:px-6 lg:px-10 flex justify-center">
  <div
    className="
      w-full
      max-w-sm
      sm:max-w-2xl
      lg:max-w-5xl
      xl:max-w-6xl

      flex
      flex-col
      gap-6
    "
  >
    {projects.map((item, index) => (
      <div
        key={index}
        className="
          bg-[#3D3B5B]
          border border-[#57537A]
          rounded-3xl

          p-5
          sm:p-7
          lg:p-8

          transition-all
          duration-300
          hover:scale-[1.01]
        "
      >
        {/* TOP */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
          
          {/* LEFT */}
          <div className="flex-1">
            <h2
              className="
                text-white
                font-semibold

                text-2xl
                sm:text-3xl
                lg:text-4xl
              "
            >
              {item.title}
            </h2>

            <p
              className="
                text-[#D5D4E3]

                text-base
                sm:text-lg
                lg:text-xl

                leading-relaxed

                mt-4
                max-w-3xl
              "
            >
              {item.desc}
            </p>

            <div className="mt-5">
              <p
                className="
                  text-[#A8A7BE]

                  text-sm
                  sm:text-base
                  lg:text-lg

                  tracking-[3px]
                "
              >
                Funding amount: {item.amount}
              </p>
            </div>
          </div>

          {/* STATUS */}
          <div className="lg:ml-10">
            <span
              className={`
                ${item.color}

                inline-flex
                items-center

                px-5
                sm:px-6

                py-2
                sm:py-3

                rounded-full

                text-white

                text-sm
                sm:text-base
              `}
            >
              {item.status}
            </span>
          </div>
        </div>
      </div>
    ))}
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
<Footer/>
        </div>
        </>
    );
}
 
export default Discover;