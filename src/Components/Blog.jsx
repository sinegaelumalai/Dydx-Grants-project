import Footer from "./Footer";

const Blog = () => {
    const blogCards = [
  {
    round: "Round 9",
    title: "Round 9 of approvals",
    date: "January 1, 2022",
  },
  {
    round: "Round 8",
    title: "Round 8 of approvals",
    date: "January 1, 2022",
  },
  {
    round: "Round 7",
    title: "Round 7 of approved grants",
    date: "January 1, 2022",
  },
  {
    round: "Round 6",
    title: "Round 6 of approved grants",
    date: "January 1, 2022",
  },
  {
    round: "Round 5",
    title: "Fifth round of approvals",
    date: "January 1, 2022",
  },
  {
    round: "Round 4",
    title: "Third round of approvals",
    date: "January 1, 2022",
  },
  {
    round: "Round 5",
    title: "Fifth round of approvals",
    date: "January 1, 2022",
  },
  {
    round: "Round 4",
    title: "Third round of approvals",
    date: "January 1, 2022",
  },
];
    return ( 
        <>
        <section className="w-full bg-black text-white py-10 sm:py-14 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6">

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
              Blog
            </h1>
          </div>

          {/* FILTER BUTTONS */}
          <div className="mt-8 lg:mt-6">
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
                  Latest
                </button>

                {["Funding round", "Spotlight", "News & updates"].map(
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
      <section className="w-full bg-black py-10 sm:py-8 lg:py-10 px-4">
      
      <div
        className="
          max-w-7xl
          mx-auto
          lg:px-20
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-2

          gap-6
          lg:gap-8
        "
      >
        {blogCards.map((item, index) => (
          <div
            key={index}
            className="
              bg-[#3D3B5B]
              border border-[#6762FF]

              rounded-3xl
              overflow-hidden

              transition-all
              duration-300

              hover:-translate-y-1
            "
          >

            {/* TOP IMAGE AREA */}
            <div
              className="
                relative

                h-52
                sm:h-60
                lg:h-72

                bg-[#1E1D35]

                overflow-hidden
              "
            >

              {/* GRID EFFECT */}
              <div
                className="
                  absolute
                  inset-0

                  opacity-20

                  bg-[linear-gradient(to_right,#6B63FF_1px,transparent_1px),linear-gradient(to_bottom,#6B63FF_1px,transparent_1px)]
                  bg-[size:28px_28px]
                "
              />

              {/* CIRCLE */}
              <div
                className="
                  absolute

                  w-[220px]
                  h-[120px]

                  sm:w-[260px]
                  sm:h-[140px]

                  border
                  border-[#6B63FF]

                  rounded-full

                  top-1/2
                  left-1/2

                  -translate-x-1/2
                  -translate-y-1/2
                "
              />

              {/* TEXT */}
              <div
                className="
                  absolute
                  inset-0

                  flex
                  flex-col
                  items-center
                  justify-center

                  text-center
                "
              >
                <p
                  className="
                    text-[#B5B4C7]

                    text-xs
                    sm:text-sm

                    tracking-wide
                  "
                >
                  Funding round
                </p>

                <h1
                  className="
                    text-white

                    text-4xl
                    sm:text-5xl
                    lg:text-6xl

                    font-bold

                    leading-none

                    mt-2
                  "
                >
                  {item.round}
                </h1>

                <h2
                  className="
                    text-white

                    text-3xl
                    sm:text-4xl
                    lg:text-5xl

                    font-bold

                    leading-none
                  "
                >
                  of approvals
                </h2>
              </div>

              {/* CORNER SHAPE */}
              <div
                className="
                  absolute
                  bottom-0
                  right-0

                  w-8
                  h-8

                  bg-[#6B63FF]

                  clip-path-triangle
                "
              />
            </div>

            {/* CONTENT */}
            <div
              className="
                p-5
                sm:p-6
                lg:p-7
              "
            >

              <p
                className="
                  text-[#B5B4C7]

                  text-sm
                  sm:text-base

                  tracking-widest
                "
              >
                Funding round
              </p>

              <h2
                className="
                  text-white

                  text-2xl
                  sm:text-3xl
                  lg:text-2xl

                  font-semibold

                  mt-3

                  leading-snug
                "
              >
                {item.title}
              </h2>

              <p
                className="
                  text-[#B5B4C7]

                  mt-12

                  text-sm
                  sm:text-base
                "
              >
                {item.date}
              </p>
              
            </div>
            
          </div>
        ))}
        
      </div>
      <div className="flex justify-center items-center mt-10">
        <button className="text-white bg-gray-600 px-10 rounded-md py-2">Load More</button>
      </div>
      <Footer/>
    </section>
    

        </>
     );
}
 
export default Blog;