export default function HeroSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20">
        <div className="grid gap-8 items-center md:grid-cols-2">
          
          {/* Text */}
          <div className="space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Your Headline Here
            </h1>
            <p className="text-lg sm:text-xl text-gray-600">
              A short subheading or description goes here.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="inline-flex items-center rounded-lg px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium shadow hover:scale-[1.01] transition-transform"
              >
                Get Started
              </a>
              <a
                href="#"
                className="inline-flex items-center rounded-lg px-4 py-2 border border-gray-200 text-gray-700 hover:bg-gray-50"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Image */}
          <div>
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-gray-100">
              <img
                src="/images/placeholder.jpg" 
                alt="Preview"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
