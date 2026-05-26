import Footer from "./Footer";

const FundedGrants = () => {
    const cards = [
  {
    title: "Hedgie banner",
    desc: "They can be used to deliver spacecraft to the ends of the solar system with hyper-pinpoint accuracy.",
    users: ["🧑"],
    image: false,
  },
  {
    title: "Hedgie educational content",
    desc: "They are mathematically consistent in the sense that no one rule would ever violate another.",
    users: ["🧑", "👨"],
    image: false,
  },
  {
    title: "Hedgie educational content",
    desc: "This proved to be impossible using the traditional concepts of space and time.",
    users: ["🧑", "👨", "👩", "+3"],
    image: true,
  },
  {
    title: "Japanese content website",
    desc: "Historically, the electron, for example, was thought to behave like a particle.",
    users: ["🧑", "👨", "👩", "+1"],
    image: true,
  },
  {
    title: "DGP referral program",
    desc: "They finally obtained a consistent description of the behavior of matter on a small scale.",
    users: ["🧑", "👨", "👩"],
    image: false,
  },
  {
    title: "ETHGlobal event sponsorship",
    desc: "Because atomic behavior is so unlike ordinary experience.",
    users: ["🧑"],
    image: true,
  },
  {
    title: "Rust SDK",
    desc: "At the end of the 19th century, physics appeared to be at an apex.",
    users: ["🧑", "👨", "👩"],
    image: false,
  },
  {
    title: "Hack for Inclusion Sponsorship",
    desc: "Light did indeed sometimes behave like a particle.",
    users: ["🧑", "👨"],
    image: false,
  },
  {
    title: "Gitcoin Grants Round 13 sponsorship",
    desc: "We have to learn about them in an imaginative fashion.",
    users: ["🧑"],
    image: false,
  },
];
  return (
    <>
      <section className=" bg-black min-h-screen text-white">
        <div className="container mx-auto p-5 ">
          <h1 className="text-3xl text-center lg:mt-10 lg:text-5xl  font-bold">
            Funded grants
          </h1>
          <div className="lg:mt-13">
            <div className="w-full overflow-x-auto scrollbar-hide py-4">
              <div
                className="
      flex
      items-center

      gap-4
      sm:gap-8
      lg:gap-10

      min-w-max
    "
              >
                <button
                  className="
        bg-gray-600

        px-4
        sm:px-5

        py-2

        rounded-lg

        text-sm
        sm:text-base

        whitespace-nowrap

        flex-shrink-0
      "
                >
                  All
                </button>

                <button
                  className="
        text-sm
        sm:text-base

        whitespace-nowrap

        flex-shrink-0
      "
                >
                  Technical / Tool Development
                </button>

                <button
                  className="
        text-sm
        sm:text-base

        whitespace-nowrap

        flex-shrink-0
      "
                >
                  Governance
                </button>

                <button
                  className="
        text-sm
        sm:text-base

        whitespace-nowrap

        flex-shrink-0
      "
                >
                  Growth / Marketing
                </button>

                <button
                  className="
        text-sm
        sm:text-base

        whitespace-nowrap

        flex-shrink-0
      "
                >
                  Analytics
                </button>

                <button
                  className="
        text-sm
        sm:text-base

        whitespace-nowrap

        flex-shrink-0
      "
                >
                  Third Party Provider
                </button>
              </div>
            </div>
          </div>

          <section className="w-full bg-black py-10 px-4 sm:px-6 lg:px-10">
      <div
        className="
          max-w-7xl
          mx-auto

          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3

          gap-6
        "
      >
        {cards.map((item, index) => (
          <div
            key={index}
            className="
              bg-[#3B3A5B]
              rounded-3xl
              overflow-hidden
              border border-[#57537A]

              min-h-[420px]

              flex
              flex-col
              justify-between

              transition-all
              duration-300
              hover:-translate-y-1
            "
          >

            {/* TOP IMAGE */}
            {item.image && (
              <div
                className="
                  h-36
                  w-full
                  bg-[#23223A]
                "
              />
            )}

            {/* CONTENT */}
            <div className="p-6 flex flex-col flex-1">

              <div>
                <p
                  className="
                    text-[#B5B4C7]
                    text-sm
                    tracking-wider
                  "
                >
                  Category
                </p>

                <h2
                  className="
                    text-white
                    text-2xl
                    sm:text-3xl
                    lg:text-2xl

                    font-semibold
                    mt-2
                  "
                >
                  {item.title}
                </h2>

                <p
                  className="
                    text-[#A7A6BC]
                    text-sm
                    sm:text-base

                    mt-3
                    tracking-widest
                  "
                >
                  Funding amount: $5,000 - $6,000
                </p>

                <p
                  className="
                    text-[#E2E1EE]
                    text-sm
                    sm:text-base

                    leading-relaxed
                    mt-5
                  "
                >
                  {item.desc}
                </p>
              </div>

              {/* USERS */}
              <div className="flex items-center mt-10">
                {item.users.map((user, i) => (
                  <div
                    key={i}
                    className="
                      w-10
                      h-10

                      rounded-full

                      bg-[#6B63FF]
                      border-2
                      border-[#3B3A5B]

                      flex
                      items-center
                      justify-center

                      text-sm
                      text-white

                      -ml-2 first:ml-0
                    "
                  >
                    {user}
                  </div>
                ))}
              </div>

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
<Footer/>
        </div>

      </section>
    </>
  );
};

export default FundedGrants;
