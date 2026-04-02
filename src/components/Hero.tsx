import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative pt-16 sm:pt-10">

      <Image
        src="/li1.jpg"
        width={1200}
        height={900}
        alt="hero image"
        className="w-full h-auto"
      />

      <div className="hidden sm:block absolute top-1/2 left-3 md:left-[10%] -translate-y-1/2 bg-white w-48 sm:w-56 md:w-64 lg:w-80 space-y-3 lg:space-y-5 p-4 sm:p-5 md:p-6 lg:p-8 shadow-lg rounded-lg">

        <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold leading-snug">
          New Lipsticks for you girl
        </h1>

        <p className="text-gray-600 text-xs sm:text-sm md:text-base">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
        </p>

        <button className="bg-black uppercase text-white text-xs sm:text-sm md:text-base px-6 md:px-8 py-2 md:py-3 rounded-md hover:bg-pink-600 transition-colors w-full sm:w-auto">
          Shop Now
        </button>

      </div>
    </div>
  );
}