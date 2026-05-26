import Footer from "./Footer";

const Applygraant = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="w-full bg-black text-white pt-10 sm:pt-14 lg:pt-20 overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* CONTENT */}
          <div
            className="
              max-w-4xl
              mx-auto
              text-center
            "
          >

            {/* HEADING */}
            <h1
              className="
                text-3xl
                sm:text-5xl
                md:text-6xl
                lg:text-7xl

                font-bold

                leading-tight
                tracking-tight
              "
            >
              Apply for a grant
            </h1>

            {/* DESCRIPTION */}
            <p
              className="
                mt-5
                sm:mt-8
                lg:mt-10

                text-base
                sm:text-xl
                lg:text-2xl

                text-gray-300

                leading-relaxed
                sm:leading-loose

                max-w-3xl
                mx-auto
              "
            >
              Please complete the application below for Grant
              consideration! Learn more about the criteria used
              for selecting grants.
            </p>

          </div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="w-full bg-black py-10 sm:py-14 lg:py-16 px-4">
        
        <div className="max-w-3xl mx-auto">

          {/* TITLE */}
          <h1
            className="
              text-white

              text-3xl
              sm:text-4xl
              lg:text-5xl

              font-bold

              mb-8
              sm:mb-10
            "
          >
            Grant application
          </h1>

          {/* FORM CONTAINER */}
          <div
            className="
              w-full

              bg-[#ECECEC]

              border
              border-[#6B63FF]

              rounded-2xl
              sm:rounded-3xl

              px-5
              sm:px-8
              lg:px-12

              py-6
              sm:py-8
              lg:py-10
            "
          >

            {/* FORM */}
            <form className="flex flex-col gap-8">

              {/* NAME */}
              <div>
                <label
                  className="
                    block

                    text-[#4A4A4A]

                    text-lg
                    sm:text-xl
                    lg:text-2xl

                    font-medium

                    mb-3
                  "
                >
                  Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  className="
                    w-full

                    h-12
                    sm:h-14

                    border
                    border-[#D0D0D0]

                    bg-transparent

                    rounded-lg

                    px-4

                    text-black

                    outline-none

                    text-sm
                    sm:text-base
                  "
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  className="
                    block

                    text-[#4A4A4A]

                    text-lg
                    sm:text-xl
                    lg:text-2xl

                    font-medium

                    mb-2
                  "
                >
                  Email <span className="text-red-500">*</span>
                </label>

                <p
                  className="
                    text-[#666]

                    text-sm
                    sm:text-base

                    mb-4

                    leading-relaxed
                  "
                >
                  Primary contact if applying as a team/company
                </p>

                <input
                  type="email"
                  className="
                    w-full

                    h-12
                    sm:h-14

                    border
                    border-[#D0D0D0]

                    bg-transparent

                    rounded-lg

                    px-4

                    text-black

                    outline-none

                    text-sm
                    sm:text-base
                  "
                />
              </div>

              {/* ABOUT YOU */}
              <div>
                <label
                  className="
                    block

                    text-[#4A4A4A]

                    text-lg
                    sm:text-xl
                    lg:text-2xl

                    font-medium

                    mb-2
                  "
                >
                  About You <span className="text-red-500">*</span>
                </label>

                <p
                  className="
                    text-[#666]

                    text-sm
                    sm:text-base

                    mb-4

                    leading-relaxed
                  "
                >
                  Tell us about yourself and/or your team
                </p>

                <textarea
                  rows="3"
                  className="
                    w-full

                    border
                    border-[#D0D0D0]

                    bg-transparent

                    rounded-lg

                    px-4
                    py-4

                    text-black

                    outline-none

                    resize-none

                    text-sm
                    sm:text-base
                  "
                />
              </div>

              {/* ADDITIONAL LINKS */}
              <div>
                <label
                  className="
                    block

                    text-[#4A4A4A]

                    text-lg
                    sm:text-xl
                    lg:text-2xl

                    font-medium

                    mb-2
                  "
                >
                  Additional Links
                </label>

                <p
                  className="
                    text-[#666]

                    text-sm
                    sm:text-base

                    mb-4

                    leading-relaxed
                  "
                >
                  If helpful, please share any links about you
                  (e.g. Website, GitHub, Twitter)
                </p>

                <textarea
                  rows="2"
                  className="
                    w-full

                    border
                    border-[#D0D0D0]

                    bg-transparent

                    rounded-lg

                    px-4
                    py-4

                    text-black

                    outline-none

                    resize-none

                    text-sm
                    sm:text-base
                  "
                />
              </div>

              {/* BUTTON */}
              <button
                className="
                  w-full
                  sm:w-fit

                  bg-[#6B63FF]

                  hover:bg-[#5A52F5]

                  transition-all
                  duration-300

                  text-white

                  text-sm
                  sm:text-base
                  lg:text-lg

                  font-medium

                  px-8
                  sm:px-10

                  py-3
                  sm:py-4

                  rounded-xl
                "
              >
                Submit Application
              </button>

            </form>

          </div>

        </div>
      </section>
      <Footer/>
    </>
  );
};

export default Applygraant;