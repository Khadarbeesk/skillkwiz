
import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 space-y-8">

        {/* First row */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr_1fr] items-center gap-6">

          {/* Top left - skills_2 */}
          <div className="relative w-full md:w-full h-[400px] md:h-[500px] flex justify-center md:justify-start items-center">
            <div className="absolute top-0 left-0 w-[80%] h-[80%] transform -rotate-6 hover:-rotate-3 transition-transform duration-500">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional standing in a futuristic technology environment"
                width={350}
                height={500}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* First center content */}
          <div className="text-center px-2">
            <h2 className="text-2xl md:text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Top right - skills_1 */}
          <div className="relative w-full md:w-full h-[400px] md:h-[500px] flex justify-center md:justify-end items-center">
            <div className="absolute top-0 right-0 w-[80%] h-[80%] transform rotate-6 hover:rotate-3 transition-transform duration-500">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working in a futuristic technology environment"
                width={350}
                height={500}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

        </div>

        {/* Second row */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr_1fr] items-center gap-6">

          {/* Bottom left - skills_3 with skills_6 behind */}
          <div className="relative w-full md:w-full h-[400px] md:h-[500px] flex justify-center md:justify-start items-center">

            {/* Background image - skills_6 */}
            <div className="absolute bottom-0 left-[10%] w-[80%] h-[80%] transform -rotate-6 hover:rotate-0 transition-transform duration-300">
              <Image
                src="/images/homepage/skills_6.png"
                alt="Futuristic technology background"
                width={350}
                height={500}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Foreground image - skills_3 */}
            <div className="absolute top-0 left-0 w-[80%] h-[80%] transform -rotate-12 hover:-rotate-6 transition-transform duration-300 z-10">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Woman working at a computer"
                width={350}
                height={500}
                className="w-full h-full object-contain"
              />
            </div>

          </div>

          {/* Second center content */}
          <div className="text-center px-2">
            <h2 className="text-2xl md:text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Bottom right - skills_4 with skills_5 behind */}
          <div className="relative w-full md:w-full h-[400px] md:h-[500px] flex justify-center md:justify-end items-center">

            {/* Background image - skills_5 */}
            <div className="absolute bottom-0 right-[10%] w-[80%] h-[80%] transform rotate-6 hover:rotate-0 transition-transform duration-300">
              <Image
                src="/images/homepage/skills_5.png"
                alt="Technology workspace background"
                width={350}
                height={500}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Foreground image - skills_4 */}
            <div className="absolute top-0 right-0 w-[80%] h-[80%] transform rotate-[9deg] hover:rotate-6 transition-transform duration-300 z-10">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Professional working at a computer desk"
                width={350}
                height={500}
                className="w-full h-full object-contain"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
