
import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-16 text-white relative overflow-hidden">
      {/* Original background */}
      <div className="absolute inset-0 flex pointer-events-none">
        <div className="w-full relative">

          {/* Top blue background */}
          <div className="absolute top-0 left-0 right-0 h-[40%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          </div>

          {/* Bottom blue background with globe */}
          <div className="absolute bottom-0 left-0 right-0 h-[40%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />

            {/* Globe animation */}
            <div className="absolute inset-0 flex justify-center items-center opacity-60">
              <img
                src="/images/homepage/home_globe.gif"
                alt=""
                className="w-full max-w-2xl"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>

        <p className="text-center max-w-3xl mx-auto mb-12 text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Cards container */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-16 relative h-[450px] md:h-[400px]">

          {/* Skill Library - Left card */}
          <div className="w-full max-w-xs md:w-64 md:max-w-none md:absolute md:left-[calc(50%-280px)] md:top-4 md:z-10 md:rotate-[-25deg]">
            <article className="bg-white rounded-lg p-6 text-black max-w-xs w-full md:h-[350px] shadow-lg transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-2xl motion-reduce:transition-none">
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

          {/* Secure Testing - Center card */}
          <div className="w-full max-w-xs md:w-64 md:max-w-none md:absolute md:left-[calc(50%-130px)] md:z-20">
            <article className="bg-white rounded-lg p-6 text-black max-w-xs w-full md:h-[350px] shadow-lg transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-2xl motion-reduce:transition-none">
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

          {/* Flexible Pricing - Right card */}
          <div className="w-full max-w-xs md:w-64 md:max-w-none md:absolute md:right-[calc(50%-280px)] md:top-4 md:z-10 md:rotate-[25deg]">
            <article className="bg-white rounded-lg p-6 text-black max-w-xs w-full md:h-[350px] shadow-lg transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-2xl motion-reduce:transition-none">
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

        {/* Call to action */}
        <div className="text-center mt-32 md:mt-24 relative z-20">
          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>

          <p className="max-w-2xl mx-auto mb-8 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>

          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all duration-300"
          >
            Get Started
          </Link>
        </div>

      </div>
    </section>
  );
}
