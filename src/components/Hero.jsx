export default function Hero({ darkMode }) {
  return (
    <section id="home" className="relative py-20 overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-20"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-digital-waves-9885-large.mp4" type="video/mp4" />
        </video>
        <div className={`absolute inset-0 ${darkMode ? 'bg-gray-900/80' : 'bg-white/80'}`}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-center md:text-left animate-fadeIn">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Transform Your Digital Experience
            </h1>
            <p className="text-xl mb-8 text-gray-600 dark:text-gray-300">
              Our platform helps you create stunning digital experiences with ease. 
              Join thousands of satisfied customers today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 animate-pulse-slow">
                Get Started Free
              </button>
              <button className="border-2 border-purple-600 text-purple-600 dark:border-purple-400 dark:text-purple-400 px-8 py-4 rounded-full font-bold hover:bg-purple-600 hover:text-white transition-all duration-300">
                Watch Demo
              </button>
            </div>
          </div>
          
          <div className="md:w-1/2 mt-10 md:mt-0 animate-float">
            <img 
              src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Hero Illustration" 
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
        
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '10K+', label: 'Users' },
            { value: '50K+', label: 'Downloads' },
            { value: '100+', label: 'Countries' },
            { value: '4.9', label: 'Rating' }
          ].map((item, index) => (
            <div key={index} className="p-4">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{item.value}</div>
              <div className="text-gray-600 dark:text-gray-300">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}