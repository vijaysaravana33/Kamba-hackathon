import { ChevronDown } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-cyan-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight">
                Welcome to <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Prestige Academy</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                A leading institution dedicated to excellence in education and holistic development of students. Empowering minds, shaping futures.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 transform">
                Explore More
              </button>
              <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors duration-300">
                Learn More
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">1995</p>
                <p className="text-sm text-gray-600">Established</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">500+</p>
                <p className="text-sm text-gray-600">Students</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">50+</p>
                <p className="text-sm text-gray-600">Faculty</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-8 aspect-square flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-6xl">📚</div>
                <p className="text-2xl font-bold text-gray-800">Building Tomorrow's Leaders</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-12 animate-bounce">
        <ChevronDown className="w-6 h-6 text-blue-600" />
      </div>
    </section>
  );
}
