
import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="relative py-16 text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">

        {/* Top background */}
        <div className="absolute top-0 left-0 right-0 h-[40%]">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* Bottom background */}
        <div className="absolute bottom-0 left-0 right-0 h-[40%]">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="w-full h-full object-cover"
          />

          {/* Globe animation */}
          <div className="absolute inset-0 flex justify-center items-center opacity-60">
            <img
              src="/images/homepage/home_globe.gif"
              alt=""
              className="w-full max-w-2xl"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span>
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>

        <p className="text-center max-w-3xl mx-auto mb-12 text-sm leading-relaxed">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Three Cards - V Shape Layout */}
        <div className="
          relative
          flex flex-col items-center gap-6
          md:block
          md:h-[430px]
          mb-12
        ">

          {/* LEFT CARD */}
          <div className="
            relative z-10
            w-full max-w-xs
            md:absolute
            md:top-7
            md:left-[calc(50%-350px)]
            md:w-64 md:max-w-none
            md:rotate-[-20deg]
            transition-transform duration-500
          ">
            <article className="
              bg-white rounded-lg p-6 text-black
              max-w-xs w-full md:h-[350px]
              shadow-lg
              transition-all duration-500 ease-in-out
              hover:-translate-y-2 hover:shadow-2xl
              motion-reduce:transition-none
            ">

              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/homepage/books.gif"
                    alt="Skill Library animation"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                Skill Library
              </h3>

              <p className="text-gray-700 text-center text-sm">
                Access our extensive library of skill assessments covering
                technical, professional, and soft skills for comprehensive
                candidate evaluation.
              </p>

            </article>
          </div>

          {/* CENTER CARD */}
          <div className="
            relative z-30
            w-full max-w-xs
            md:absolute
            md:top-0
            md:left-[calc(50%-128px)]
            md:w-64 md:max-w-none
          ">
            <article className="
              bg-white rounded-lg p-6 text-black
              max-w-xs w-full md:h-[350px]
              shadow-xl
              transition-all duration-500 ease-in-out
              hover:-translate-y-2 hover:shadow-2xl
              motion-reduce:transition-none
            ">

              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/homepage/guard.gif"
                    alt="Secure Testing animation"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                Secure Testing
              </h3>

              <p className="text-gray-700 text-center text-sm">
                Our testing is done in secure content-aware environments.
                Candidates are authenticated through multiple identification
                layers including biometric verification such as facial
                recognition, security numbers, which are then periodically
                validated throughout the test.
              </p>

            </article>
          </div>

          {/* RIGHT CARD */}
          <div className="
            relative z-10
            w-full max-w-xs
            md:absolute
            md:top-7
            md:left-[calc(50%+94px)]
            md:w-64 md:max-w-none
            md:rotate-[20deg]
            transition-transform duration-500
          ">
            <article className="
              bg-white rounded-lg p-6 text-black
              max-w-xs w-full md:h-[350px]
              shadow-lg
              transition-all duration-500 ease-in-out
              hover:-translate-y-2 hover:shadow-2xl
              motion-reduce:transition-none
            ">

              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/homepage/dollar.gif"
                    alt="Flexible Pricing animation"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                Flexible Pricing
              </h3>

              <p className="text-gray-700 text-center text-sm">
                Our pricing model is designed to scale with your needs. Pay only
                for what you use with our credit-based system. Larger
                organizations can benefit from our Enterprise plan with unlimited
                testing and custom features.
              </p>

            </article>
          </div>

        </div>

        {/* Call to Action */}
        <div className="relative z-20 text-center mt-10 md:mt-4 pb-4">

          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>

          <p className="max-w-2xl mx-auto mb-8 text-sm leading-relaxed">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>

          <Link
            href="/services"
            className="
              inline-flex items-center justify-center
              bg-[#f7d03e] text-black
              px-8 py-3
              rounded-md font-medium
              hover:bg-opacity-90
              transition-all duration-300
            "
          >
            Get Started
          </Link>

        </div>

      </div>
    </section>
  );
}
